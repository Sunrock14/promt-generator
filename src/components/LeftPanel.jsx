import { useState } from 'react'
import './LeftPanel.css'

const LeftPanel = ({ promptData, updatePromptData, setJsonOutput }) => {
  const [dropdownOptions, setDropdownOptions] = useState({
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

  const [expandedSections, setExpandedSections] = useState({
    subject: true,
    environment: false,
    camera: false,
    lighting: false,
    style: false,
    output: false,
    negative: false
  })

  const [lightingEnabled, setLightingEnabled] = useState({
    keyLight: false,
    fillLight: false,
    rimLight: false,
    backgroundLight: false
  })

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const addOption = (fieldName) => {
    const newOption = prompt(`Enter new option for ${fieldName}:`)
    if (newOption && newOption.trim()) {
      setDropdownOptions(prev => ({
        ...prev,
        [fieldName]: [...prev[fieldName], newOption.trim()]
      }))
    }
  }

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

  const generateJSON = () => {
    const output = {
      prompt: {
        description: promptData.mainDescription,
        subject_details: {},
        environment: {},
        camera_settings: {},
        lighting_setup: {},
        style: {}
      },
      output_preferences: {},
      negative_prompt: {}
    }

    // Subject details
    if (promptData.subject.gender) output.prompt.subject_details.gender = promptData.subject.gender
    if (promptData.subject.age) output.prompt.subject_details.age = promptData.subject.age
    if (promptData.subject.pose) output.prompt.subject_details.pose = promptData.subject.pose
    if (promptData.subject.expression) output.prompt.subject_details.expression = promptData.subject.expression
    if (promptData.subject.shotType) output.prompt.subject_details.shot_type = promptData.subject.shotType
    if (promptData.subject.composition) output.prompt.subject_details.composition = promptData.subject.composition

    if (promptData.subject.clothing.top || promptData.subject.clothing.bottom || promptData.subject.clothing.footwear) {
      output.prompt.subject_details.clothing = {}
      if (promptData.subject.clothing.top) output.prompt.subject_details.clothing.top = promptData.subject.clothing.top
      if (promptData.subject.clothing.bottom) output.prompt.subject_details.clothing.bottom = promptData.subject.clothing.bottom
      if (promptData.subject.clothing.footwear) output.prompt.subject_details.clothing.footwear = promptData.subject.clothing.footwear
    }

    // Environment
    if (promptData.environment.setting) output.prompt.environment.setting = promptData.environment.setting
    if (promptData.environment.atmosphere) output.prompt.environment.atmosphere = promptData.environment.atmosphere
    if (promptData.environment.studioColor) output.prompt.environment.studio_color = promptData.environment.studioColor
    if (promptData.environment.floorMaterial) output.prompt.environment.floor_material = promptData.environment.floorMaterial

    // Camera settings
    if (promptData.camera.lensType) output.prompt.camera_settings.lens_type = promptData.camera.lensType
    if (promptData.camera.aperture) output.prompt.camera_settings.aperture = promptData.camera.aperture
    if (promptData.camera.filmStock) output.prompt.camera_settings.film_stock = promptData.camera.filmStock
    if (promptData.camera.iso) output.prompt.camera_settings.iso = promptData.camera.iso
    if (promptData.camera.shutterSpeed) output.prompt.camera_settings.shutter_speed = promptData.camera.shutterSpeed
    if (promptData.camera.focusPoint) output.prompt.camera_settings.focus_point = promptData.camera.focusPoint

    // Lighting
    Object.entries(promptData.lighting).forEach(([key, value]) => {
      if (value) {
        output.prompt.lighting_setup[key.replace(/([A-Z])/g, '_$1').toLowerCase()] = value
      }
    })

    // Style
    if (promptData.style.tone) output.prompt.style.tone = promptData.style.tone
    if (promptData.style.aesthetic.length > 0) output.prompt.style.aesthetic = promptData.style.aesthetic.join(', ')
    if (promptData.style.mood) output.prompt.style.mood = promptData.style.mood

    // Output preferences
    if (promptData.output.resolution) output.output_preferences.resolution = promptData.output.resolution
    if (promptData.output.aspectRatio) output.output_preferences.aspect_ratio = promptData.output.aspectRatio

    // Negative prompt
    if (promptData.negativePrompt.excludeVisuals.length > 0) {
      output.negative_prompt.exclude_visuals = promptData.negativePrompt.excludeVisuals
    }
    if (promptData.negativePrompt.excludeStyles.length > 0) {
      output.negative_prompt.exclude_styles = promptData.negativePrompt.excludeStyles
    }

    setJsonOutput(JSON.stringify(output, null, 2))
  }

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
          rows="3"
        />
      </div>

      {/* Subject Details */}
      <div className="form-section collapsible">
        <h2 className="section-header" onClick={() => toggleSection('subject')}>
          <span className={`arrow ${expandedSections.subject ? 'down' : 'right'}`}>▶</span>
          Subject Details
        </h2>
        {expandedSections.subject && (
          <div className="section-content">
            <div className="form-group">
              <label>Gender</label>
              <div className="input-with-button">
                <select
                  value={promptData.subject.gender}
                  onChange={(e) => updatePromptData('subject.gender', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.gender.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('gender')}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label>Age</label>
              <div className="input-with-button">
                <select
                  value={promptData.subject.age}
                  onChange={(e) => updatePromptData('subject.age', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.age.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('age')}>+</button>
              </div>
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
              <div className="input-with-button">
                <select
                  value={promptData.subject.shotType}
                  onChange={(e) => updatePromptData('subject.shotType', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.shotType.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('shotType')}>+</button>
              </div>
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
        )}
      </div>

      {/* Environment */}
      <div className="form-section collapsible">
        <h2 className="section-header" onClick={() => toggleSection('environment')}>
          <span className={`arrow ${expandedSections.environment ? 'down' : 'right'}`}>▶</span>
          Environment
        </h2>
        {expandedSections.environment && (
          <div className="section-content">
            <div className="form-group">
              <label>Setting</label>
              <div className="input-with-button">
                <select
                  value={promptData.environment.setting}
                  onChange={(e) => updatePromptData('environment.setting', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.setting.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('setting')}>+</button>
              </div>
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
        )}
      </div>

      {/* Camera Settings */}
      <div className="form-section collapsible">
        <h2 className="section-header" onClick={() => toggleSection('camera')}>
          <span className={`arrow ${expandedSections.camera ? 'down' : 'right'}`}>▶</span>
          Camera Settings
        </h2>
        {expandedSections.camera && (
          <div className="section-content">
            <div className="form-group">
              <label>Lens Type</label>
              <div className="input-with-button">
                <select
                  value={promptData.camera.lensType}
                  onChange={(e) => updatePromptData('camera.lensType', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.lensType.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('lensType')}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label>Aperture</label>
              <div className="input-with-button">
                <select
                  value={promptData.camera.aperture}
                  onChange={(e) => updatePromptData('camera.aperture', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.aperture.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('aperture')}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label>Film Stock / Color Profile</label>
              <div className="input-with-button">
                <select
                  value={promptData.camera.filmStock}
                  onChange={(e) => updatePromptData('camera.filmStock', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.filmStock.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('filmStock')}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label>ISO</label>
              <div className="input-with-button">
                <select
                  value={promptData.camera.iso}
                  onChange={(e) => updatePromptData('camera.iso', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.iso.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('iso')}>+</button>
              </div>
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
        )}
      </div>

      {/* Lighting Setup */}
      <div className="form-section collapsible">
        <h2 className="section-header" onClick={() => toggleSection('lighting')}>
          <span className={`arrow ${expandedSections.lighting ? 'down' : 'right'}`}>▶</span>
          Lighting Setup
        </h2>
        {expandedSections.lighting && (
          <div className="section-content">
            {['keyLight', 'fillLight', 'rimLight', 'backgroundLight'].map(lightType => (
              <div key={lightType} className="lighting-group">
                <div className="form-group">
                  <label>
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
                      onChange={(e) => updatePromptData(`lighting.${lightType}.type`, e.target.value)}
                      placeholder="Type (e.g., large softbox)"
                    />
                    <input
                      type="text"
                      value={promptData.lighting[lightType]?.position || ''}
                      onChange={(e) => updatePromptData(`lighting.${lightType}.position`, e.target.value)}
                      placeholder="Position"
                    />
                    <input
                      type="text"
                      value={promptData.lighting[lightType]?.intensity || ''}
                      onChange={(e) => updatePromptData(`lighting.${lightType}.intensity`, e.target.value)}
                      placeholder="Intensity"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Style */}
      <div className="form-section collapsible">
        <h2 className="section-header" onClick={() => toggleSection('style')}>
          <span className={`arrow ${expandedSections.style ? 'down' : 'right'}`}>▶</span>
          Style
        </h2>
        {expandedSections.style && (
          <div className="section-content">
            <div className="form-group">
              <label>Tone</label>
              <div className="input-with-button">
                <select
                  value={promptData.style.tone}
                  onChange={(e) => updatePromptData('style.tone', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.tone.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('tone')}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label>Aesthetic (Multiple)</label>
              <div className="input-with-button">
                <select
                  multiple
                  value={promptData.style.aesthetic}
                  onChange={(e) => {
                    const values = Array.from(e.target.selectedOptions, option => option.value)
                    updatePromptData('style.aesthetic', values)
                  }}
                  style={{ height: '100px' }}
                >
                  {dropdownOptions.aesthetic.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('aesthetic')}>+</button>
              </div>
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
        )}
      </div>

      {/* Output Preferences */}
      <div className="form-section collapsible">
        <h2 className="section-header" onClick={() => toggleSection('output')}>
          <span className={`arrow ${expandedSections.output ? 'down' : 'right'}`}>▶</span>
          Output Preferences
        </h2>
        {expandedSections.output && (
          <div className="section-content">
            <div className="form-group">
              <label>Resolution</label>
              <div className="input-with-button">
                <select
                  value={promptData.output.resolution}
                  onChange={(e) => updatePromptData('output.resolution', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.resolution.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('resolution')}>+</button>
              </div>
            </div>

            <div className="form-group">
              <label>Aspect Ratio</label>
              <div className="input-with-button">
                <select
                  value={promptData.output.aspectRatio}
                  onChange={(e) => updatePromptData('output.aspectRatio', e.target.value)}
                >
                  <option value="">Select...</option>
                  {dropdownOptions.aspectRatio.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
                <button className="add-btn" onClick={() => addOption('aspectRatio')}>+</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Negative Prompt */}
      <div className="form-section collapsible">
        <h2 className="section-header" onClick={() => toggleSection('negative')}>
          <span className={`arrow ${expandedSections.negative ? 'down' : 'right'}`}>▶</span>
          Negative Prompt
        </h2>
        {expandedSections.negative && (
          <div className="section-content">
            <div className="form-group">
              <label>Exclude Visuals (comma-separated)</label>
              <textarea
                value={promptData.negativePrompt.excludeVisuals.join(', ')}
                onChange={(e) => {
                  const values = e.target.value.split(',').map(v => v.trim()).filter(v => v)
                  updatePromptData('negativePrompt.excludeVisuals', values)
                }}
                placeholder="e.g., distorted features, extra limbs, blurry"
                rows="3"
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
                rows="3"
              />
            </div>
          </div>
        )}
      </div>

      <button className="generate-btn" onClick={generateJSON}>
        Generate JSON
      </button>
    </div>
  )
}

export default LeftPanel
