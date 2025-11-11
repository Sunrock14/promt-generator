# AI Image Prompt Generator

A professional web application for generating structured JSON prompts for AI image generation. This tool helps you create detailed, well-structured prompts with various parameters including camera settings, lighting, style, and more.

## Features

- **Split-Screen Interface**: Left panel for input controls, right panel for JSON output
- **Collapsible Sections**: Organize your prompt settings into manageable categories
- **Dynamic Dropdowns**: Pre-populated options with ability to add custom values
- **Multiple Selection**: Support for multiple aesthetic choices
- **Lighting Controls**: Enable/disable different types of lights with detailed settings
- **Live JSON Generation**: Real-time JSON output based on your selections
- **Editable Output**: Manual editing of generated JSON
- **Copy to Clipboard**: One-click copy functionality
- **JSON Formatting**: Auto-format JSON for better readability

## Available Sections

1. **Main Description** - Overall description of the image
2. **Subject Details** - Gender, age, pose, expression, shot type, clothing
3. **Environment** - Setting, atmosphere, studio color, floor material
4. **Camera Settings** - Lens type, aperture, film stock, ISO, shutter speed
5. **Lighting Setup** - Key light, fill light, rim light, background light
6. **Style** - Tone, aesthetic, mood
7. **Output Preferences** - Resolution, aspect ratio
8. **Negative Prompt** - Elements to exclude from the image

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will open at `http://localhost:5173/`

### Building for Production

Build the application:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## How to Use

1. **Enter Main Description**: Start by describing the overall image you want to generate
2. **Expand Sections**: Click on section headers to expand/collapse different categories
3. **Fill in Details**:
   - Use dropdowns for predefined options
   - Click the `+` button next to dropdowns to add custom options
   - Enter text in input fields for custom descriptions
   - Check lighting options to enable specific light sources
4. **Generate JSON**: Click the "Generate JSON" button to create the structured prompt
5. **Copy or Edit**:
   - Use "Copy JSON" to copy the output to clipboard
   - Use "Format JSON" to prettify the JSON structure
   - Manually edit the JSON in the right panel if needed
6. **Use the Prompt**: Copy the JSON and use it with your AI image generation tool

## Customization

You can easily add more options to any dropdown by:
1. Clicking the `+` button next to the dropdown
2. Entering your custom value
3. The new option will be available for selection

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **CSS3** - Styling with modern features
- **JavaScript ES6+** - Modern JavaScript features

## Project Structure

```
promt-generator/
├── src/
│   ├── components/
│   │   ├── LeftPanel.jsx       # Form controls and input fields
│   │   ├── LeftPanel.css       # Styling for left panel
│   │   ├── RightPanel.jsx      # JSON output display
│   │   └── RightPanel.css      # Styling for right panel
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # App-level styling
│   ├── index.css               # Global styles
│   └── main.jsx                # Application entry point
├── index.html                  # HTML template
├── package.json                # Project dependencies
└── vite.config.js             # Vite configuration
```

## License

This project is open source and available for personal and commercial use.
