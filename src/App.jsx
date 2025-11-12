import { useState } from 'react'
import './App.css'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'
import AppHeader from './components/AppHeader'
import ExamplePromptsPage from './pages/ExamplePromptsPage'

// Default example prompt - simple portrait
const defaultPromptData = {
  mainDescription: 'A professional portrait photograph of a young woman in natural lighting',
  subject: {
    gender: 'female',
    age: 'young adult',
    pose: 'standing, looking at camera',
    expression: 'natural smile, confident',
    shotType: 'portrait',
    composition: 'centered subject, blurred background',
    clothing: {
      top: 'white cotton shirt',
      bottom: '',
      footwear: ''
    }
  },
  environment: {
    setting: 'outdoor',
    atmosphere: 'bright, natural',
    studioColor: '',
    floorMaterial: ''
  },
  camera: {
    lensType: '50mm prime lens',
    aperture: 'f/1.8',
    filmStock: 'Kodak Portra 400',
    iso: '400',
    shutterSpeed: '1/125s',
    focusPoint: "subject's face"
  },
  lighting: {
    keyLight: {
      type: 'natural sunlight',
      position: '45 degrees from left',
      intensity: 'medium'
    },
    fillLight: null,
    rimLight: null,
    backgroundLight: null
  },
  style: {
    tone: 'realistic film photography',
    aesthetic: ['documentary'],
    mood: 'warm, natural, authentic'
  },
  output: {
    resolution: '4K (3840x2160)',
    aspectRatio: '3:4'
  },
  negativePrompt: {
    excludeVisuals: ['distorted features', 'blurry', 'overexposure'],
    excludeStyles: ['illustration', 'cartoon', 'anime']
  }
}

function App() {
  const [promptData, setPromptData] = useState(defaultPromptData)
  const [jsonOutput, setJsonOutput] = useState('')
  const [activePage, setActivePage] = useState('generator')

  const updatePromptData = (path, value) => {
    setPromptData(prev => {
      const newData = { ...prev }
      const keys = path.split('.')
      let current = newData

      for (let i = 0; i < keys.length - 1; i++) {
        current = current[keys[i]]
      }

      current[keys[keys.length - 1]] = value
      return newData
    })
  }

  const clearAll = () => {
    setPromptData({
      mainDescription: '',
      subject: {
        gender: '',
        age: '',
        pose: '',
        expression: '',
        shotType: '',
        composition: '',
        clothing: {
          top: '',
          bottom: '',
          footwear: ''
        }
      },
      environment: {
        setting: '',
        atmosphere: '',
        studioColor: '',
        floorMaterial: ''
      },
      camera: {
        lensType: '',
        aperture: '',
        filmStock: '',
        iso: '',
        shutterSpeed: '',
        focusPoint: ''
      },
      lighting: {
        keyLight: null,
        fillLight: null,
        rimLight: null,
        backgroundLight: null
      },
      style: {
        tone: '',
        aesthetic: [],
        mood: ''
      },
      output: {
        resolution: '',
        aspectRatio: ''
      },
      negativePrompt: {
        excludeVisuals: [],
        excludeStyles: []
      }
    })
    setJsonOutput('')
  }

  const renderGenerator = () => (
    <div className="app-container">
      <LeftPanel
        promptData={promptData}
        updatePromptData={updatePromptData}
        setJsonOutput={setJsonOutput}
      />
      <RightPanel
        jsonOutput={jsonOutput}
        setJsonOutput={setJsonOutput}
        clearAll={clearAll}
      />
    </div>
  )

  return (
    <div className="app-shell">
      <AppHeader activePage={activePage} onNavigate={setActivePage} />
      <main className={`app-main ${activePage === 'generator' ? 'generator-view' : 'examples-view'}`}>
        {activePage === 'generator' ? renderGenerator() : <ExamplePromptsPage />}
      </main>
    </div>
  )
}

export default App
