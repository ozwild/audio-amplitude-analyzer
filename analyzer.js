const fs = require('fs');
const path = require('path');
const wav = require('wav-decoder');

const inputPath = process.argv[2];
const fpsArg = process.argv.find(arg => arg.startsWith('--fps='));
const targetFPS = fpsArg ? parseInt(fpsArg.split('=')[1]) : 30;

if (!inputPath || !fs.existsSync(inputPath)) {
  console.error('Usage: node smart-wav-analyzer.js <file-or-directory> [--fps=60]');
  process.exit(1);
}

const processFile = async (filePath) => {
  try {
    const buffer = fs.readFileSync(filePath);
    const audioData = await wav.decode(buffer);
    const samples = audioData.channelData[0];
    const sampleRate = audioData.sampleRate;
    const samplesPerFrame = Math.floor(sampleRate / targetFPS);

    const downsampled = [];
    for (let i = 0; i < samples.length; i += samplesPerFrame) {
      const chunk = samples.slice(i, i + samplesPerFrame);
      const avg = chunk.reduce((sum, val) => sum + Math.abs(val), 0) / chunk.length;
      downsampled.push(avg);
    }

    const max = Math.max(...downsampled);
    const normalized = downsampled.map(v => v / max);

    const outputFile = path.join(path.dirname(filePath), path.basename(filePath, '.wav') + `_amplitude_${targetFPS}fps.json`);
    fs.writeFileSync(outputFile, JSON.stringify(normalized, null, 2));
    console.log(`✔ Processed ${path.basename(filePath)} → ${outputFile}`);
  } catch (err) {
    console.error(`✖ Error processing ${filePath}:`, err.message);
  }
};

const stats = fs.statSync(inputPath);
if (stats.isDirectory()) {
  const wavFiles = fs.readdirSync(inputPath).filter(f => f.endsWith('.wav'));
  wavFiles.forEach(file => processFile(path.join(inputPath, file)));
} else if (stats.isFile() && inputPath.endsWith('.wav')) {
  processFile(inputPath);
} else {
  console.error('Input must be a .wav file or a directory containing .wav files.');
}