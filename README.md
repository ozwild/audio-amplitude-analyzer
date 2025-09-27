# 🎧 Audio Amplitude Analyzer

This Node.js tool extracts normalized amplitude data from `.wav` files for use in audio-reactive visualizations (e.g., with @diffusionstudio/core).

## Features
- Supports single `.wav` file or entire directory
- Downsamples to target FPS (default: 30)
- Outputs normalized amplitude values (0–1) as JSON
- Compatible with high sample rates (e.g., 96kHz)

## Usage

### Analyze a single file
```bash
node analyzer.js track.wav --fps=60
```

### Analyze all `.wav` files in a directory
```bash
node analyzer.js ./audio --fps=30
```

## Output
Each file generates a JSON file: `track_amplitude_60fps.json`

## Requirements
- Node.js
- `wav-decoder` package