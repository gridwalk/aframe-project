# A-Frame VR Project

A modern VR project built with Vite and A-Frame 1.7.0.

## Features

- 🚀 **Vite** for fast development and building
- 🥽 **A-Frame 1.7.0** for WebXR VR experiences
- 📱 **Responsive design** for desktop and mobile
- 🎮 **Interactive elements** with hover and click animations
- 🌟 **Modern ES modules** syntax

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## VR Experience

- **Desktop**: Use mouse to look around and click to interact
- **Mobile**: Use touch controls and device orientation
- **VR Headset**: Click the VR button to enter VR mode

## Project Structure

```
aframe-project/
├── index.html          # Main HTML entry point
├── src/
│   ├── main.js         # JavaScript entry point
│   └── styles.css      # Custom CSS styles
├── vite.config.js      # Vite configuration
└── package.json        # Project dependencies
```

## Technologies Used

- **A-Frame 1.7.0**: WebXR framework for VR experiences
- **Vite**: Fast build tool and development server
- **ES Modules**: Modern JavaScript module system

## Development

The project uses Vite's hot module replacement for fast development. Any changes to the source files will automatically reload in the browser.

## License

ISC
