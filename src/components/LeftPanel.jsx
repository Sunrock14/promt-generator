import { useEffect, useState } from 'react'
import CreatableSelect from 'react-select/creatable'
import './LeftPanel.css'
import { useDropdownOptions } from '../hooks/useDropdownOptions'
import { useTranslation } from '../i18n/TranslationProvider'

const FieldLabel = ({ id, label, helper }) => (
  <div className="label-stack">
    <label htmlFor={id}>{label}</label>
    {helper && <span className="helper-text">{helper}</span>}
  </div>
)

const SectionHelper = ({ text }) => (
  text ? <p className="section-helper">{text}</p> : null
)

const fieldId = (name) => `field-${name}`

const LeftPanel = ({ promptData, updatePromptData, setJsonOutput }) => {
  const { t, locale } = useTranslation()
  const { dropdownOptions, addCustomOption } = useDropdownOptions(locale)
  const selectPlaceholder = t('common.placeholders.selectOrType')
  const selectMultiPlaceholder = t('common.placeholders.selectOrTypeMulti')
  const getPlaceholder = (key) => t(`leftPanel.placeholders.${key}`)

  const [lightingEnabled, setLightingEnabled] = useState({
    keyLight: !!promptData.lighting.keyLight,
    fillLight: !!promptData.lighting.fillLight,
    rimLight: !!promptData.lighting.rimLight,
    backgroundLight: !!promptData.lighting.backgroundLight
  })

  useEffect(() => {
    const output = {
      prompt: {},
      output_preferences: {},
      negative_prompt: {}
    }

    if (promptData.mainDescription) {
      output.prompt.description = promptData.mainDescription
    }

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

    const environment = {}
    if (promptData.environment.setting) environment.setting = promptData.environment.setting
    if (promptData.environment.atmosphere) environment.atmosphere = promptData.environment.atmosphere
    if (promptData.environment.studioColor) environment.studio_color = promptData.environment.studioColor
    if (promptData.environment.floorMaterial) environment.floor_material = promptData.environment.floorMaterial
    if (Object.keys(environment).length > 0) output.prompt.environment = environment

    const cameraSettings = {}
    if (promptData.camera.lensType) cameraSettings.lens_type = promptData.camera.lensType
    if (promptData.camera.aperture) cameraSettings.aperture = promptData.camera.aperture
    if (promptData.camera.filmStock) cameraSettings.film_stock = promptData.camera.filmStock
    if (promptData.camera.iso) cameraSettings.iso = promptData.camera.iso
    if (promptData.camera.shutterSpeed) cameraSettings.shutter_speed = promptData.camera.shutterSpeed
    if (promptData.camera.focusPoint) cameraSettings.focus_point = promptData.camera.focusPoint
    if (Object.keys(cameraSettings).length > 0) output.prompt.camera_settings = cameraSettings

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

    const style = {}
    if (promptData.style.tone) style.tone = promptData.style.tone
    if (promptData.style.aesthetic && promptData.style.aesthetic.length > 0) {
      style.aesthetic = promptData.style.aesthetic.join(', ')
    }
    if (promptData.style.mood) style.mood = promptData.style.mood
    if (Object.keys(style).length > 0) output.prompt.style = style

    if (promptData.output.resolution) output.output_preferences.resolution = promptData.output.resolution
    if (promptData.output.aspectRatio) output.output_preferences.aspect_ratio = promptData.output.aspectRatio

    if (promptData.negativePrompt.excludeVisuals && promptData.negativePrompt.excludeVisuals.length > 0) {
      output.negative_prompt.exclude_visuals = promptData.negativePrompt.excludeVisuals
    }
    if (promptData.negativePrompt.excludeStyles && promptData.negativePrompt.excludeStyles.length > 0) {
      output.negative_prompt.exclude_styles = promptData.negativePrompt.excludeStyles
    }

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
  const toOptions = (arr = []) => arr.map(toOption)

  return (
    <div className="left-panel">
      <h1>{t('leftPanel.title')}</h1>

      <div className="form-section">
        <FieldLabel
          id={fieldId('main-description')}
          label={t('leftPanel.sections.mainDescription.title')}
          helper={t('leftPanel.sections.mainDescription.helper')}
        />
        <textarea
          id={fieldId('main-description')}
          value={promptData.mainDescription}
          onChange={(e) => updatePromptData('mainDescription', e.target.value)}
          placeholder={getPlaceholder('mainDescription')}
          rows="2"
        />
      </div>

      <div className="form-section">
        <h2>{t('leftPanel.sections.subject.title')}</h2>

        <div className="form-group">
          <FieldLabel
            id={fieldId('subject-gender')}
            label={t('leftPanel.sections.subject.fields.gender.label')}
            helper={t('leftPanel.sections.subject.fields.gender.helper')}
          />
          <CreatableSelect
            inputId={fieldId('subject-gender')}
            value={promptData.subject.gender ? toOption(promptData.subject.gender) : null}
            onChange={(option) => updatePromptData('subject.gender', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('gender', value)
              updatePromptData('subject.gender', value)
            }}
            options={toOptions(dropdownOptions.gender)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('subject-age')}
            label={t('leftPanel.sections.subject.fields.age.label')}
            helper={t('leftPanel.sections.subject.fields.age.helper')}
          />
          <CreatableSelect
            inputId={fieldId('subject-age')}
            value={promptData.subject.age ? toOption(promptData.subject.age) : null}
            onChange={(option) => updatePromptData('subject.age', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('age', value)
              updatePromptData('subject.age', value)
            }}
            options={toOptions(dropdownOptions.age)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('subject-pose')}
            label={t('leftPanel.sections.subject.fields.pose.label')}
            helper={t('leftPanel.sections.subject.fields.pose.helper')}
          />
          <textarea
            id={fieldId('subject-pose')}
            value={promptData.subject.pose}
            onChange={(e) => updatePromptData('subject.pose', e.target.value)}
            placeholder={getPlaceholder('subjectPose')}
            rows="2"
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('subject-expression')}
            label={t('leftPanel.sections.subject.fields.expression.label')}
            helper={t('leftPanel.sections.subject.fields.expression.helper')}
          />
          <input
            id={fieldId('subject-expression')}
            type="text"
            value={promptData.subject.expression}
            onChange={(e) => updatePromptData('subject.expression', e.target.value)}
            placeholder={getPlaceholder('subjectExpression')}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('subject-shot-type')}
            label={t('leftPanel.sections.subject.fields.shotType.label')}
            helper={t('leftPanel.sections.subject.fields.shotType.helper')}
          />
          <CreatableSelect
            inputId={fieldId('subject-shot-type')}
            value={promptData.subject.shotType ? toOption(promptData.subject.shotType) : null}
            onChange={(option) => updatePromptData('subject.shotType', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('shotType', value)
              updatePromptData('subject.shotType', value)
            }}
            options={toOptions(dropdownOptions.shotType)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('subject-composition')}
            label={t('leftPanel.sections.subject.fields.composition.label')}
            helper={t('leftPanel.sections.subject.fields.composition.helper')}
          />
          <textarea
            id={fieldId('subject-composition')}
            value={promptData.subject.composition}
            onChange={(e) => updatePromptData('subject.composition', e.target.value)}
            placeholder={getPlaceholder('subjectComposition')}
            rows="2"
          />
        </div>

        <h3>{t('leftPanel.sections.subject.clothingTitle')}</h3>
        <SectionHelper text={t('leftPanel.sections.subject.clothingHelper')} />

        <div className="form-group">
          <FieldLabel
            id={fieldId('clothing-top')}
            label={t('leftPanel.sections.subject.fields.clothingTop.label')}
            helper={t('leftPanel.sections.subject.fields.clothingTop.helper')}
          />
          <input
            id={fieldId('clothing-top')}
            type="text"
            value={promptData.subject.clothing.top}
            onChange={(e) => updatePromptData('subject.clothing.top', e.target.value)}
            placeholder={getPlaceholder('clothingTop')}
          />
        </div>
        <div className="form-group">
          <FieldLabel
            id={fieldId('clothing-bottom')}
            label={t('leftPanel.sections.subject.fields.clothingBottom.label')}
            helper={t('leftPanel.sections.subject.fields.clothingBottom.helper')}
          />
          <input
            id={fieldId('clothing-bottom')}
            type="text"
            value={promptData.subject.clothing.bottom}
            onChange={(e) => updatePromptData('subject.clothing.bottom', e.target.value)}
            placeholder={getPlaceholder('clothingBottom')}
          />
        </div>
        <div className="form-group">
          <FieldLabel
            id={fieldId('clothing-footwear')}
            label={t('leftPanel.sections.subject.fields.clothingFootwear.label')}
            helper={t('leftPanel.sections.subject.fields.clothingFootwear.helper')}
          />
          <input
            id={fieldId('clothing-footwear')}
            type="text"
            value={promptData.subject.clothing.footwear}
            onChange={(e) => updatePromptData('subject.clothing.footwear', e.target.value)}
            placeholder={getPlaceholder('clothingFootwear')}
          />
        </div>
      </div>

      <div className="form-section">
        <h2>{t('leftPanel.sections.environment.title')}</h2>

        <div className="form-group">
          <FieldLabel
            id={fieldId('environment-setting')}
            label={t('leftPanel.sections.environment.fields.setting.label')}
            helper={t('leftPanel.sections.environment.fields.setting.helper')}
          />
          <CreatableSelect
            inputId={fieldId('environment-setting')}
            value={promptData.environment.setting ? toOption(promptData.environment.setting) : null}
            onChange={(option) => updatePromptData('environment.setting', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('setting', value)
              updatePromptData('environment.setting', value)
            }}
            options={toOptions(dropdownOptions.setting)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('environment-atmosphere')}
            label={t('leftPanel.sections.environment.fields.atmosphere.label')}
            helper={t('leftPanel.sections.environment.fields.atmosphere.helper')}
          />
          <input
            id={fieldId('environment-atmosphere')}
            type="text"
            value={promptData.environment.atmosphere}
            onChange={(e) => updatePromptData('environment.atmosphere', e.target.value)}
            placeholder={getPlaceholder('environmentAtmosphere')}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('environment-studio-color')}
            label={t('leftPanel.sections.environment.fields.studioColor.label')}
            helper={t('leftPanel.sections.environment.fields.studioColor.helper')}
          />
          <input
            id={fieldId('environment-studio-color')}
            type="text"
            value={promptData.environment.studioColor}
            onChange={(e) => updatePromptData('environment.studioColor', e.target.value)}
            placeholder={getPlaceholder('environmentStudioColor')}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('environment-floor')}
            label={t('leftPanel.sections.environment.fields.floorMaterial.label')}
            helper={t('leftPanel.sections.environment.fields.floorMaterial.helper')}
          />
          <input
            id={fieldId('environment-floor')}
            type="text"
            value={promptData.environment.floorMaterial}
            onChange={(e) => updatePromptData('environment.floorMaterial', e.target.value)}
            placeholder={getPlaceholder('environmentFloorMaterial')}
          />
        </div>
      </div>

      <div className="form-section">
        <h2>{t('leftPanel.sections.camera.title')}</h2>

        <div className="form-group">
          <FieldLabel
            id={fieldId('camera-lens-type')}
            label={t('leftPanel.sections.camera.fields.lensType.label')}
            helper={t('leftPanel.sections.camera.fields.lensType.helper')}
          />
          <CreatableSelect
            inputId={fieldId('camera-lens-type')}
            value={promptData.camera.lensType ? toOption(promptData.camera.lensType) : null}
            onChange={(option) => updatePromptData('camera.lensType', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('lensType', value)
              updatePromptData('camera.lensType', value)
            }}
            options={toOptions(dropdownOptions.lensType)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('camera-aperture')}
            label={t('leftPanel.sections.camera.fields.aperture.label')}
            helper={t('leftPanel.sections.camera.fields.aperture.helper')}
          />
          <CreatableSelect
            inputId={fieldId('camera-aperture')}
            value={promptData.camera.aperture ? toOption(promptData.camera.aperture) : null}
            onChange={(option) => updatePromptData('camera.aperture', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('aperture', value)
              updatePromptData('camera.aperture', value)
            }}
            options={toOptions(dropdownOptions.aperture)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('camera-film-stock')}
            label={t('leftPanel.sections.camera.fields.filmStock.label')}
            helper={t('leftPanel.sections.camera.fields.filmStock.helper')}
          />
          <CreatableSelect
            inputId={fieldId('camera-film-stock')}
            value={promptData.camera.filmStock ? toOption(promptData.camera.filmStock) : null}
            onChange={(option) => updatePromptData('camera.filmStock', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('filmStock', value)
              updatePromptData('camera.filmStock', value)
            }}
            options={toOptions(dropdownOptions.filmStock)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('camera-iso')}
            label={t('leftPanel.sections.camera.fields.iso.label')}
            helper={t('leftPanel.sections.camera.fields.iso.helper')}
          />
          <CreatableSelect
            inputId={fieldId('camera-iso')}
            value={promptData.camera.iso ? toOption(promptData.camera.iso) : null}
            onChange={(option) => updatePromptData('camera.iso', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('iso', value)
              updatePromptData('camera.iso', value)
            }}
            options={toOptions(dropdownOptions.iso)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('camera-shutter-speed')}
            label={t('leftPanel.sections.camera.fields.shutterSpeed.label')}
            helper={t('leftPanel.sections.camera.fields.shutterSpeed.helper')}
          />
          <input
            id={fieldId('camera-shutter-speed')}
            type="text"
            value={promptData.camera.shutterSpeed}
            onChange={(e) => updatePromptData('camera.shutterSpeed', e.target.value)}
            placeholder={getPlaceholder('cameraShutterSpeed')}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('camera-focus-point')}
            label={t('leftPanel.sections.camera.fields.focusPoint.label')}
            helper={t('leftPanel.sections.camera.fields.focusPoint.helper')}
          />
          <input
            id={fieldId('camera-focus-point')}
            type="text"
            value={promptData.camera.focusPoint}
            onChange={(e) => updatePromptData('camera.focusPoint', e.target.value)}
            placeholder={getPlaceholder('cameraFocusPoint')}
          />
        </div>
      </div>

      <div className="form-section">
        <h2>{t('leftPanel.sections.lighting.title')}</h2>
        <SectionHelper text={t('leftPanel.sections.lighting.helper')} />

        {['keyLight', 'fillLight', 'rimLight', 'backgroundLight'].map(lightType => (
          <div key={lightType} className="lighting-group">
            <div className="form-group">
              <label className="checkbox-label" htmlFor={fieldId(`${lightType}-toggle`)}>
                <input
                  id={fieldId(`${lightType}-toggle`)}
                  type="checkbox"
                  checked={lightingEnabled[lightType]}
                  onChange={() => toggleLighting(lightType)}
                />
                {t(`leftPanel.sections.lighting.switches.${lightType}`)}
              </label>
            </div>
            {lightingEnabled[lightType] && (
              <div className="light-details">
                <div className="form-group">
                  <FieldLabel
                    id={fieldId(`${lightType}-type`)}
                    label={t('leftPanel.sections.lighting.fields.type.label')}
                    helper={t('leftPanel.sections.lighting.fields.type.helper')}
                  />
                  <input
                    id={fieldId(`${lightType}-type`)}
                    type="text"
                    value={promptData.lighting[lightType]?.type || ''}
                    onChange={(e) => {
                      const updatedLight = { ...(promptData.lighting[lightType] ?? {}), type: e.target.value }
                      updatePromptData(`lighting.${lightType}`, updatedLight)
                    }}
                    placeholder={getPlaceholder('lightingType')}
                  />
                </div>
                <div className="form-group">
                  <FieldLabel
                    id={fieldId(`${lightType}-position`)}
                    label={t('leftPanel.sections.lighting.fields.position.label')}
                    helper={t('leftPanel.sections.lighting.fields.position.helper')}
                  />
                  <input
                    id={fieldId(`${lightType}-position`)}
                    type="text"
                    value={promptData.lighting[lightType]?.position || ''}
                    onChange={(e) => {
                      const updatedLight = { ...(promptData.lighting[lightType] ?? {}), position: e.target.value }
                      updatePromptData(`lighting.${lightType}`, updatedLight)
                    }}
                    placeholder={getPlaceholder('lightingPosition')}
                  />
                </div>
                <div className="form-group">
                  <FieldLabel
                    id={fieldId(`${lightType}-intensity`)}
                    label={t('leftPanel.sections.lighting.fields.intensity.label')}
                    helper={t('leftPanel.sections.lighting.fields.intensity.helper')}
                  />
                  <input
                    id={fieldId(`${lightType}-intensity`)}
                    type="text"
                    value={promptData.lighting[lightType]?.intensity || ''}
                    onChange={(e) => {
                      const updatedLight = { ...(promptData.lighting[lightType] ?? {}), intensity: e.target.value }
                      updatePromptData(`lighting.${lightType}`, updatedLight)
                    }}
                    placeholder={getPlaceholder('lightingIntensity')}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="form-section">
        <h2>{t('leftPanel.sections.style.title')}</h2>

        <div className="form-group">
          <FieldLabel
            id={fieldId('style-tone')}
            label={t('leftPanel.sections.style.fields.tone.label')}
            helper={t('leftPanel.sections.style.fields.tone.helper')}
          />
          <CreatableSelect
            inputId={fieldId('style-tone')}
            value={promptData.style.tone ? toOption(promptData.style.tone) : null}
            onChange={(option) => updatePromptData('style.tone', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('tone', value)
              updatePromptData('style.tone', value)
            }}
            options={toOptions(dropdownOptions.tone)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('style-aesthetic')}
            label={t('leftPanel.sections.style.fields.aesthetic.label')}
            helper={t('leftPanel.sections.style.fields.aesthetic.helper')}
          />
          <CreatableSelect
            inputId={fieldId('style-aesthetic')}
            isMulti
            value={toOptions(promptData.style.aesthetic)}
            onChange={(options) => updatePromptData('style.aesthetic', options ? options.map(o => o.value) : [])}
            onCreateOption={(value) => {
              addCustomOption('aesthetic', value)
              const nextValues = [...promptData.style.aesthetic, value]
              const uniqueValues = Array.from(new Set(nextValues))
              updatePromptData('style.aesthetic', uniqueValues)
            }}
            options={toOptions(dropdownOptions.aesthetic)}
            styles={customStyles}
            placeholder={selectMultiPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('style-mood')}
            label={t('leftPanel.sections.style.fields.mood.label')}
            helper={t('leftPanel.sections.style.fields.mood.helper')}
          />
          <input
            id={fieldId('style-mood')}
            type="text"
            value={promptData.style.mood}
            onChange={(e) => updatePromptData('style.mood', e.target.value)}
            placeholder={getPlaceholder('styleMood')}
          />
        </div>
      </div>

      <div className="form-section">
        <h2>{t('leftPanel.sections.output.title')}</h2>

        <div className="form-group">
          <FieldLabel
            id={fieldId('output-resolution')}
            label={t('leftPanel.sections.output.fields.resolution.label')}
            helper={t('leftPanel.sections.output.fields.resolution.helper')}
          />
          <CreatableSelect
            inputId={fieldId('output-resolution')}
            value={promptData.output.resolution ? toOption(promptData.output.resolution) : null}
            onChange={(option) => updatePromptData('output.resolution', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('resolution', value)
              updatePromptData('output.resolution', value)
            }}
            options={toOptions(dropdownOptions.resolution)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('output-aspect-ratio')}
            label={t('leftPanel.sections.output.fields.aspectRatio.label')}
            helper={t('leftPanel.sections.output.fields.aspectRatio.helper')}
          />
          <CreatableSelect
            inputId={fieldId('output-aspect-ratio')}
            value={promptData.output.aspectRatio ? toOption(promptData.output.aspectRatio) : null}
            onChange={(option) => updatePromptData('output.aspectRatio', option ? option.value : '')}
            onCreateOption={(value) => {
              addCustomOption('aspectRatio', value)
              updatePromptData('output.aspectRatio', value)
            }}
            options={toOptions(dropdownOptions.aspectRatio)}
            styles={customStyles}
            isClearable
            placeholder={selectPlaceholder}
          />
        </div>
      </div>

      <div className="form-section">
        <h2>{t('leftPanel.sections.negativePrompt.title')}</h2>

        <div className="form-group">
          <FieldLabel
            id={fieldId('negative-visuals')}
            label={t('leftPanel.sections.negativePrompt.fields.excludeVisuals.label')}
            helper={t('leftPanel.sections.negativePrompt.fields.excludeVisuals.helper')}
          />
          <textarea
            id={fieldId('negative-visuals')}
            value={promptData.negativePrompt.excludeVisuals.join(', ')}
            onChange={(e) => {
              const values = e.target.value.split(',').map(v => v.trim()).filter(v => v)
              updatePromptData('negativePrompt.excludeVisuals', values)
            }}
            placeholder={getPlaceholder('negativeVisuals')}
            rows="2"
          />
        </div>

        <div className="form-group">
          <FieldLabel
            id={fieldId('negative-styles')}
            label={t('leftPanel.sections.negativePrompt.fields.excludeStyles.label')}
            helper={t('leftPanel.sections.negativePrompt.fields.excludeStyles.helper')}
          />
          <textarea
            id={fieldId('negative-styles')}
            value={promptData.negativePrompt.excludeStyles.join(', ')}
            onChange={(e) => {
              const values = e.target.value.split(',').map(v => v.trim()).filter(v => v)
              updatePromptData('negativePrompt.excludeStyles', values)
            }}
            placeholder={getPlaceholder('negativeStyles')}
            rows="2"
          />
        </div>
      </div>
    </div>
  )
}

export default LeftPanel
