import { useEffect, useState } from 'react'
import CreatableSelect from 'react-select/creatable'
import './LeftPanel.css'

const LeftPanel = ({ promptData, updatePromptData, setJsonOutput }) => {
  const [dropdownOptions] = useState({
    gender: ['female', 'male', 'non-binary'],
    age: ['child', 'teenager', 'young adult', 'middle-aged', 'elderly'],
    shotType: ['full-body', 'portrait', 'close-up', 'medium shot', 'wide shot'],
    setting: ['indoor photo studio', 'outdoor', 'urban', 'nature', 'beach', 'forest'],
    lensType: ['35mm prime lens', '50mm prime lens', '85mm prime lens', '24-70mm zoom lens', 'wide-angle lens', 'telephoto lens'],
    aperture: ['f/1.4', 'f/1.8', 'f/2.8', 'f/4', 'f/5.6', 'f/8'],
    filmStock: ['Kodak Portra 400', 'Kodak Portra 800', 'Fujifilm Pro 400H', 'Cinestill 800T', 'Ilford HP5'],
    iso: ['100', '200', '400', '800', '1600'],
    tone: ['realistic film photography', 'digital photography', 'vintage', 'modern'],
    aesthetic: ['cinematic fashion editorial', 'documentary', 'fine art', 'commercial', 'street photography'],
    resolution: ['4K (3840x2160)', '8K (7680x4320)', '1080p (1920x1080)'],
    aspectRatio: ['16:9', '3:4', '1:1', '9:16', '21:9']
  })

  const [lightingEnabled, setLightingEnabled] = useState({
    keyLight: !!promptData.lighting.keyLight,
    fillLight: !!promptData.lighting.fillLight,
    rimLight: !!promptData.lighting.rimLight,
    backgroundLight: !!promptData.lighting.backgroundLight
  })

  // Real-time JSON generation
  useEffect(() => {
    const output = {
      prompt: {},
      output_preferences: {},
      negative_prompt: {}
    }

    // Main description
    if (promptData.mainDescription) {
      output.prompt.description = promptData.mainDescription
    }

    // Subject details
    const subjectDetails = {}
    if (promptData.subject.gender) subjectDetails.gender = promptData.subject.gender
    if (promptData.subject.age) subjectDetails.age = promptData.subject.age
    if (promptData.subject.pose) subjectDetails.pose = promptData.subject.pose
    if (promptData.subject.expression) subjectDetails.expression = promptData.subject.expression
    if (promptData.subject.shotType) subjectDetails.shot_type = promptData.subject.shotType
    if (promptData.subject.composition) subjectDetails.composition = promptData.subject.composition

    const clothing = {}
    if (promptData.subject.clothing.top) clothing.top = promptData.subject.clothing.top
    if (promptData.subject.clothing.bottom) clothing.bottom = promptData.subject.clothing.bottom
    if (promptData.subject.clothing.footwear) clothing.footwear = promptData.subject.clothing.footwear
    if (Object.keys(clothing).length > 0) subjectDetails.clothing = clothing

    if (Object.keys(subjectDetails).length > 0) output.prompt.subject_details = subjectDetails

    // Environment
    const environment = {}
    if (promptData.environment.setting) environment.setting = promptData.environment.setting
    if (promptData.environment.atmosphere) environment.atmosphere = promptData.environment.atmosphere
    if (promptData.environment.studioColor) environment.studio_color = promptData.environment.studioColor
    if (promptData.environment.floorMaterial) environment.floor_material = promptData.environment.floorMaterial
    if (Object.keys(environment).length > 0) output.prompt.environment = environment

    // Camera settings
    const cameraSettings = {}
    if (promptData.camera.lensType) cameraSettings.lens_type = promptData.camera.lensType
    if (promptData.camera.aperture) cameraSettings.aperture = promptData.camera.aperture
    if (promptData.camera.filmStock) cameraSettings.film_stock = promptData.camera.filmStock
    if (promptData.camera.iso) cameraSettings.iso = promptData.camera.iso
    if (promptData.camera.shutterSpeed) cameraSettings.shutter_speed = promptData.camera.shutterSpeed
    if (promptData.camera.focusPoint) cameraSettings.focus_point = promptData.camera.focusPoint
    if (Object.keys(cameraSettings).length > 0) output.prompt.camera_settings = cameraSettings

    // Lighting
    const lightingSetup = {}
    Object.entries(promptData.lighting).forEach(([key, value]) => {
      if (value && (value.type || value.position || value.intensity)) {
        const lightObj = {}
        if (value.type) lightObj.type = value.type
        if (value.position) lightObj.position = value.position
        if (value.intensity) lightObj.intensity = value.intensity
        if (Object.keys(lightObj).length > 0) {
          lightingSetup[key.replace(/([A-Z])/g, '_$1').toLowerCase()] = lightObj
        }
      }
    })
    if (Object.keys(lightingSetup).length > 0) output.prompt.lighting_setup = lightingSetup

    // Style
    const style = {}
    if (promptData.style.tone) style.tone = promptData.style.tone
    if (promptData.style.aesthetic && promptData.style.aesthetic.length > 0) {
      style.aesthetic = promptData.style.aesthetic.join(', ')
    }
    if (promptData.style.mood) style.mood = promptData.style.mood
    if (Object.keys(style).length > 0) output.prompt.style = style

    // Output preferences
    if (promptData.output.resolution) output.output_preferences.resolution = promptData.output.resolution
    if (promptData.output.aspectRatio) output.output_preferences.aspect_ratio = promptData.output.aspectRatio

    // Negative prompt
    if (promptData.negativePrompt.excludeVisuals && promptData.negativePrompt.excludeVisuals.length > 0) {
      output.negative_prompt.exclude_visuals = promptData.negativePrompt.excludeVisuals
    }
    if (promptData.negativePrompt.excludeStyles && promptData.negativePrompt.excludeStyles.length > 0) {
      output.negative_prompt.exclude_styles = promptData.negativePrompt.excludeStyles
    }

    // Clean up empty objects
    if (Object.keys(output.prompt).length === 0) delete output.prompt
    if (Object.keys(output.output_preferences).length === 0) delete output.output_preferences
    if (Object.keys(output.negative_prompt).length === 0) delete output.negative_prompt

    setJsonOutput(JSON.stringify(output, null, 2))
  }, [promptData, setJsonOutput])

  const toggleLighting = (lightType) => {
    const isEnabled = !lightingEnabled[lightType]
    setLightingEnabled(prev => ({
      ...prev,
      [lightType]: isEnabled
    }))

    if (!isEnabled) {
      updatePromptData(`lighting.${lightType}`, null)
    } else {
      updatePromptData(`lighting.${lightType}`, {
        type: '',
        position: '',
        intensity: ''
      })
    }
  }

  const customStyles = {
    control: (base) => ({
      ...base,
      background: '#2a2a2a',
      borderColor: '#404040',
      minHeight: '32px',
      fontSize: '0.85rem',
      '&:hover': { borderColor: '#4a9eff' }
    }),
    menu: (base) => ({
      ...base,
      background: '#2a2a2a',
      fontSize: '0.85rem'
    }),
    option: (base, state) => ({
      ...base,
      background: state.isFocused ? '#3a3a3a' : '#2a2a2a',
      color: '#e0e0e0',
      '&:hover': { background: '#3a3a3a' }
    }),
    singleValue: (base) => ({
      ...base,
      color: '#e0e0e0'
    }),
    input: (base) => ({
      ...base,
      color: '#e0e0e0'
    }),
    multiValue: (base) => ({
      ...base,
      background: '#667eea'
    }),
    multiValueLabel: (base) => ({
      ...base,
      color: 'white'
    }),
    multiValueRemove: (base) => ({
      ...base,
      color: 'white',
      '&:hover': { background: '#764ba2', color: 'white' }
    })
  }

  const toOption = (value) => ({ value, label: value })
  const toOptions = (arr) => arr.map(toOption)

  return (
    <div className="left-panel">
      <h1>AI Image Prompt Generator</h1>

      {/* Main Description */}
      <div className="form-section">
        <label>Main Description</label>
        <textarea
          value={promptData.mainDescription}
          onChange={(e) => updatePromptData('mainDescription', e.target.value)}
          placeholder="Describe the image you want to generate..."
          rows="2"
        />
      </div>

      {/* Subject Details */}
      <div className="form-section">
        <h2>Subject Details</h2>

        <div className="form-group">
          <label>Gender</label>
          <CreatableSelect
            value={promptData.subject.gender ? toOption(promptData.subject.gender) : null}
            onChange={(option) => updatePromptData('subject.gender', option ? option.value : '')}
            options={toOptions(dropdownOptions.gender)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Age</label>
          <CreatableSelect
            value={promptData.subject.age ? toOption(promptData.subject.age) : null}
            onChange={(option) => updatePromptData('subject.age', option ? option.value : '')}
            options={toOptions(dropdownOptions.age)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Pose</label>
          <textarea
            value={promptData.subject.pose}
            onChange={(e) => updatePromptData('subject.pose', e.target.value)}
            placeholder="Describe the pose..."
            rows="2"
          />
        </div>

        <div className="form-group">
          <label>Expression</label>
          <input
            type="text"
            value={promptData.subject.expression}
            onChange={(e) => updatePromptData('subject.expression', e.target.value)}
            placeholder="e.g., neutral, confident gaze"
          />
        </div>

        <div className="form-group">
          <label>Shot Type</label>
          <CreatableSelect
            value={promptData.subject.shotType ? toOption(promptData.subject.shotType) : null}
            onChange={(option) => updatePromptData('subject.shotType', option ? option.value : '')}
            options={toOptions(dropdownOptions.shotType)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Composition</label>
          <textarea
            value={promptData.subject.composition}
            onChange={(e) => updatePromptData('subject.composition', e.target.value)}
            placeholder="Describe composition..."
            rows="2"
          />
        </div>

        <h3>Clothing</h3>
        <div className="form-group">
          <label>Top</label>
          <input
            type="text"
            value={promptData.subject.clothing.top}
            onChange={(e) => updatePromptData('subject.clothing.top', e.target.value)}
            placeholder="e.g., black winter jacket"
          />
        </div>
        <div className="form-group">
          <label>Bottom</label>
          <input
            type="text"
            value={promptData.subject.clothing.bottom}
            onChange={(e) => updatePromptData('subject.clothing.bottom', e.target.value)}
            placeholder="e.g., black cargo pants"
          />
        </div>
        <div className="form-group">
          <label>Footwear</label>
          <input
            type="text"
            value={promptData.subject.clothing.footwear}
            onChange={(e) => updatePromptData('subject.clothing.footwear', e.target.value)}
            placeholder="e.g., black boots"
          />
        </div>
      </div>

      {/* Environment */}
      <div className="form-section">
        <h2>Environment</h2>

        <div className="form-group">
          <label>Setting</label>
          <CreatableSelect
            value={promptData.environment.setting ? toOption(promptData.environment.setting) : null}
            onChange={(option) => updatePromptData('environment.setting', option ? option.value : '')}
            options={toOptions(dropdownOptions.setting)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Atmosphere</label>
          <input
            type="text"
            value={promptData.environment.atmosphere}
            onChange={(e) => updatePromptData('environment.atmosphere', e.target.value)}
            placeholder="e.g., cinematic, moody, minimalist"
          />
        </div>

        <div className="form-group">
          <label>Studio/Background Color</label>
          <input
            type="text"
            value={promptData.environment.studioColor}
            onChange={(e) => updatePromptData('environment.studioColor', e.target.value)}
            placeholder="e.g., black, white, grey"
          />
        </div>

        <div className="form-group">
          <label>Floor Material</label>
          <input
            type="text"
            value={promptData.environment.floorMaterial}
            onChange={(e) => updatePromptData('environment.floorMaterial', e.target.value)}
            placeholder="e.g., dark matte concrete"
          />
        </div>
      </div>

      {/* Camera Settings */}
      <div className="form-section">
        <h2>Camera Settings</h2>

        <div className="form-group">
          <label>Lens Type</label>
          <CreatableSelect
            value={promptData.camera.lensType ? toOption(promptData.camera.lensType) : null}
            onChange={(option) => updatePromptData('camera.lensType', option ? option.value : '')}
            options={toOptions(dropdownOptions.lensType)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Aperture</label>
          <CreatableSelect
            value={promptData.camera.aperture ? toOption(promptData.camera.aperture) : null}
            onChange={(option) => updatePromptData('camera.aperture', option ? option.value : '')}
            options={toOptions(dropdownOptions.aperture)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Film Stock / Color Profile</label>
          <CreatableSelect
            value={promptData.camera.filmStock ? toOption(promptData.camera.filmStock) : null}
            onChange={(option) => updatePromptData('camera.filmStock', option ? option.value : '')}
            options={toOptions(dropdownOptions.filmStock)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>ISO</label>
          <CreatableSelect
            value={promptData.camera.iso ? toOption(promptData.camera.iso) : null}
            onChange={(option) => updatePromptData('camera.iso', option ? option.value : '')}
            options={toOptions(dropdownOptions.iso)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Shutter Speed</label>
          <input
            type="text"
            value={promptData.camera.shutterSpeed}
            onChange={(e) => updatePromptData('camera.shutterSpeed', e.target.value)}
            placeholder="e.g., 1/125s"
          />
        </div>

        <div className="form-group">
          <label>Focus Point</label>
          <input
            type="text"
            value={promptData.camera.focusPoint}
            onChange={(e) => updatePromptData('camera.focusPoint', e.target.value)}
            placeholder="e.g., subject's face"
          />
        </div>
      </div>

      {/* Lighting Setup */}
      <div className="form-section">
        <h2>Lighting Setup</h2>

        {['keyLight', 'fillLight', 'rimLight', 'backgroundLight'].map(lightType => (
          <div key={lightType} className="lighting-group">
            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={lightingEnabled[lightType]}
                  onChange={() => toggleLighting(lightType)}
                />
                {lightType.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
              </label>
            </div>
            {lightingEnabled[lightType] && (
              <div className="light-details">
                <input
                  type="text"
                  value={promptData.lighting[lightType]?.type || ''}
                  onChange={(e) => {
                    const updatedLight = { ...promptData.lighting[lightType], type: e.target.value }
                    updatePromptData(`lighting.${lightType}`, updatedLight)
                  }}
                  placeholder="Type (e.g., large softbox)"
                />
                <input
                  type="text"
                  value={promptData.lighting[lightType]?.position || ''}
                  onChange={(e) => {
                    const updatedLight = { ...promptData.lighting[lightType], position: e.target.value }
                    updatePromptData(`lighting.${lightType}`, updatedLight)
                  }}
                  placeholder="Position"
                />
                <input
                  type="text"
                  value={promptData.lighting[lightType]?.intensity || ''}
                  onChange={(e) => {
                    const updatedLight = { ...promptData.lighting[lightType], intensity: e.target.value }
                    updatePromptData(`lighting.${lightType}`, updatedLight)
                  }}
                  placeholder="Intensity"
                />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Style */}
      <div className="form-section">
        <h2>Style</h2>

        <div className="form-group">
          <label>Tone</label>
          <CreatableSelect
            value={promptData.style.tone ? toOption(promptData.style.tone) : null}
            onChange={(option) => updatePromptData('style.tone', option ? option.value : '')}
            options={toOptions(dropdownOptions.tone)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Aesthetic (Multiple)</label>
          <CreatableSelect
            isMulti
            value={toOptions(promptData.style.aesthetic)}
            onChange={(options) => updatePromptData('style.aesthetic', options ? options.map(o => o.value) : [])}
            options={toOptions(dropdownOptions.aesthetic)}
            styles={customStyles}
            placeholder="Select or type multiple..."
          />
        </div>

        <div className="form-group">
          <label>Mood</label>
          <input
            type="text"
            value={promptData.style.mood}
            onChange={(e) => updatePromptData('style.mood', e.target.value)}
            placeholder="e.g., modern, minimalist, confident"
          />
        </div>
      </div>

      {/* Output Preferences */}
      <div className="form-section">
        <h2>Output Preferences</h2>

        <div className="form-group">
          <label>Resolution</label>
          <CreatableSelect
            value={promptData.output.resolution ? toOption(promptData.output.resolution) : null}
            onChange={(option) => updatePromptData('output.resolution', option ? option.value : '')}
            options={toOptions(dropdownOptions.resolution)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>

        <div className="form-group">
          <label>Aspect Ratio</label>
          <CreatableSelect
            value={promptData.output.aspectRatio ? toOption(promptData.output.aspectRatio) : null}
            onChange={(option) => updatePromptData('output.aspectRatio', option ? option.value : '')}
            options={toOptions(dropdownOptions.aspectRatio)}
            styles={customStyles}
            isClearable
            placeholder="Select or type..."
          />
        </div>
      </div>

      {/* Negative Prompt */}
      <div className="form-section">
        <h2>Negative Prompt</h2>

        <div className="form-group">
          <label>Exclude Visuals (comma-separated)</label>
          <textarea
            value={promptData.negativePrompt.excludeVisuals.join(', ')}
            onChange={(e) => {
              const values = e.target.value.split(',').map(v => v.trim()).filter(v => v)
              updatePromptData('negativePrompt.excludeVisuals', values)
            }}
            placeholder="e.g., distorted features, extra limbs, blurry"
            rows="2"
          />
        </div>

        <div className="form-group">
          <label>Exclude Styles (comma-separated)</label>
          <textarea
            value={promptData.negativePrompt.excludeStyles.join(', ')}
            onChange={(e) => {
              const values = e.target.value.split(',').map(v => v.trim()).filter(v => v)
              updatePromptData('negativePrompt.excludeStyles', values)
            }}
            placeholder="e.g., illustration, anime, cartoon"
            rows="2"
          />
        </div>
      </div>
    </div>
  )
}

export default LeftPanel
