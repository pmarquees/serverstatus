# ServBar

A beautiful macOS menu bar app for managing local development servers with a **Terminal Noir** aesthetic.

## Features

- 🎯 **Instant Detection**: Automatically detects servers running on common development ports
- ⚡ **One-Click Kill**: Stop any server with a single click
- 🎨 **Terminal Noir Design**: Dark, sophisticated UI with neon accents and glass morphism
- 🔄 **Auto-Refresh**: Updates server list every 3 seconds
- 💫 **Smooth Animations**: Powered by Framer Motion for delightful micro-interactions

## Monitored Ports

ServBar monitors these common development ports:
- 3000, 3001 (React, Next.js)
- 4200 (Angular)
- 5000 (Flask, various)
- 5173, 5174 (Vite)
- 8000, 8080 (Django, various)
- 8888 (Jupyter)
- 9000 (various)

## Installation

```bash
# Install dependencies
npm install

# Start development mode
npm start
```

## Development

```bash
# Run with hot reload
npm run dev
```

The app will:
1. Start a Vite dev server on port 5174
2. Launch the Electron app
3. Auto-reload on file changes

## Building

```bash
# Build for macOS
npm run build
```

This creates a distributable `.dmg` file in the `dist` folder.

## Design Philosophy

**Terminal Noir** aesthetic featuring:
- Dark gradient backgrounds (#0a0a0f → #1a1a2e)
- Neon cyan (#00ffff) and green (#00ff88) accents
- Glass morphism with subtle noise texture
- Orbitron font for headers
- IBM Plex Mono for technical information
- Smooth cubic-bezier animations
- Pulsing status indicators
- Glow effects on interactive elements

## Tech Stack

- **Electron**: Native macOS menu bar integration
- **React**: Component-based UI
- **Framer Motion**: Fluid animations
- **Vite**: Fast development builds
- **Node.js**: Server process detection

## License

MIT
