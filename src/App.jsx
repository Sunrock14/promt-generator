import { useState } from 'react'
import './App.css'
import LeftPanel from './components/LeftPanel'
import RightPanel from './components/RightPanel'

function App() {
  const [promptData, setPromptData] = useState({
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

  const [jsonOutput, setJsonOutput] = useState('')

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

  return (
    <div className="app-container">
      <LeftPanel
        promptData={promptData}
        updatePromptData={updatePromptData}
        setJsonOutput={setJsonOutput}
      />
      <RightPanel
        jsonOutput={jsonOutput}
        setJsonOutput={setJsonOutput}
      />
    </div>
  )
}

export default App
