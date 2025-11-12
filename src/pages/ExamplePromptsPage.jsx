import { useEffect, useMemo, useState } from 'react'
import { examplePrompts } from '../datas/examplePrompts'
import './ExamplePromptsPage.css'
import { useTranslation } from '../i18n/TranslationProvider'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=70'

const buildStructuredPrompt = (prompt) => {
  if (!prompt) return null

  const subject = prompt.subject ?? {}
  const metadata = prompt.metadata ?? {}
  const environment = prompt.environment ?? {}
  const output = metadata.output ?? {}

  const subjectDetails = {}
  if (subject.gender) subjectDetails.gender = subject.gender
  if (subject.age) subjectDetails.age = subject.age
  if (subject.pose) subjectDetails.pose = subject.pose
  if (subject.expression) subjectDetails.expression = subject.expression
  if (metadata.shotType) subjectDetails.shot_type = metadata.shotType
  if (subject.composition) subjectDetails.composition = subject.composition
  if (subject.clothing) {
    const clothingEntries = Object.entries(subject.clothing).reduce((acc, [key, value]) => {
      if (value) acc[key] = value
      return acc
    }, {})
    if (Object.keys(clothingEntries).length > 0) {
      subjectDetails.clothing = clothingEntries
    }
  }

  const environmentDetails = {}
  if (metadata.setting) environmentDetails.setting = metadata.setting
  if (environment.atmosphere) environmentDetails.atmosphere = environment.atmosphere
  if (environment.studioColor) environmentDetails.studio_color = environment.studioColor
  if (environment.floorMaterial) environmentDetails.floor_material = environment.floorMaterial
  if (metadata.colorPalette) environmentDetails.color_palette = metadata.colorPalette

  const cameraSettings = {}
  if (metadata.cameraBody) cameraSettings.camera_body = metadata.cameraBody
  if (metadata.lens) cameraSettings.lens_type = metadata.lens
  if (metadata.aperture) cameraSettings.aperture = metadata.aperture
  if (metadata.iso) cameraSettings.iso = metadata.iso
  if (metadata.shutterSpeed) cameraSettings.shutter_speed = metadata.shutterSpeed
  cameraSettings.focus_point = subject.focusPoint ?? 'primary subject'

  const lightingSetup = {}
  if (metadata.lighting) {
    lightingSetup.key_light = {
      type: metadata.lighting,
      position: subject.lightingPosition ?? 'scene-motivated practicals',
      intensity: subject.lightingIntensity ?? 'custom'
    }
  }

  const style = {}
  if (metadata.tone) style.tone = metadata.tone
  if (prompt.tags?.length) style.aesthetic = prompt.tags.join(', ')
  if (prompt.summary) style.mood = prompt.summary

  const structured = {
    prompt: {
      description: prompt.prompt
    },
    output_preferences: {},
    negative_prompt: {}
  }

  if (Object.keys(subjectDetails).length > 0) {
    structured.prompt.subject_details = subjectDetails
  }
  if (Object.keys(environmentDetails).length > 0) {
    structured.prompt.environment = environmentDetails
  }
  if (Object.keys(cameraSettings).some((key) => cameraSettings[key])) {
    structured.prompt.camera_settings = cameraSettings
  }
  if (Object.keys(lightingSetup).length > 0) {
    structured.prompt.lighting_setup = lightingSetup
  }
  if (Object.keys(style).length > 0) {
    structured.prompt.style = style
  }

  if (output.resolution) structured.output_preferences.resolution = output.resolution
  if (output.aspectRatio) structured.output_preferences.aspect_ratio = output.aspectRatio
  if (output.notes) structured.output_preferences.notes = output.notes

  if (prompt.negativePrompt?.excludeVisuals?.length) {
    structured.negative_prompt.exclude_visuals = prompt.negativePrompt.excludeVisuals
  }
  if (prompt.negativePrompt?.excludeStyles?.length) {
    structured.negative_prompt.exclude_styles = prompt.negativePrompt.excludeStyles
  }

  if (Object.keys(structured.output_preferences).length === 0) {
    delete structured.output_preferences
  }
  if (Object.keys(structured.negative_prompt).length === 0) {
    delete structured.negative_prompt
  }

  return structured
}

const ExamplePromptsPage = () => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState('all')
  const [selectedId, setSelectedId] = useState(examplePrompts[0]?.id ?? null)
  const [copyStatus, setCopyStatus] = useState('')
  const [jsonCopyStatus, setJsonCopyStatus] = useState('')

  const tagCloud = useMemo(() => {
    const counts = examplePrompts.reduce((acc, prompt) => {
      prompt.tags.forEach((tag) => {
        acc[tag] = (acc[tag] ?? 0) + 1
      })
      return acc
    }, {})

    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag)
  }, [])

  const filteredPrompts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    return examplePrompts.filter((prompt) => {
      const matchesTag = activeTag === 'all' || prompt.tags.includes(activeTag)
      if (!matchesTag) return false
      if (!normalizedQuery) return true
      const haystack = [prompt.title, prompt.summary, prompt.prompt, prompt.metadata.setting]
        .join(' ')
        .toLowerCase()
      return haystack.includes(normalizedQuery)
    })
  }, [query, activeTag])

  useEffect(() => {
    if (filteredPrompts.length === 0) {
      setSelectedId(null)
      return
    }
    const stillVisible = filteredPrompts.some((prompt) => prompt.id === selectedId)
    if (!stillVisible) {
      setSelectedId(filteredPrompts[0].id)
    }
  }, [filteredPrompts, selectedId])

  const selectedPrompt =
    filteredPrompts.find((prompt) => prompt.id === selectedId) ?? filteredPrompts[0] ?? null

  const structuredPrompt = useMemo(
    () => buildStructuredPrompt(selectedPrompt),
    [selectedPrompt]
  )
  const formattedJson = structuredPrompt ? JSON.stringify(structuredPrompt, null, 2) : ''

  const handleCopy = async (text, setStatus) => {
    if (!text) return

    if (!navigator?.clipboard) {
      setStatus('error')
      setTimeout(() => setStatus(''), 2000)
      return
    }

    try {
      await navigator.clipboard.writeText(text)
      setStatus('success')
    } catch (error) {
      setStatus('error')
    } finally {
      setTimeout(() => setStatus(''), 2000)
    }
  }

  const renderCard = (prompt) => {
    const isSelected = prompt.id === selectedPrompt?.id
    return (
      <article
        key={prompt.id}
        className={`example-card ${isSelected ? 'selected' : ''}`}
        onClick={() => setSelectedId(prompt.id)}
      >
        <div className="example-thumb">
          <img src={prompt.images[0]?.url ?? FALLBACK_IMAGE} alt={prompt.title} loading="lazy" />
        </div>
        <div className="example-content">
          <div className="example-chip-row">
            <span className="chip">{prompt.metadata.tone}</span>
            <span className="chip">{prompt.metadata.shotType}</span>
          </div>
          <h3>{prompt.title}</h3>
          <p>{prompt.summary}</p>
          <div className="example-tags">
            {prompt.tags.slice(0, 4).map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </article>
    )
  }

  const negativeVisuals = selectedPrompt?.negativePrompt?.excludeVisuals ?? []
  const negativeStyles = selectedPrompt?.negativePrompt?.excludeStyles ?? []

  const metaEntries = selectedPrompt
    ? [
        { label: t('examplesPage.detailLabels.shotType'), value: selectedPrompt.metadata.shotType },
        { label: t('examplesPage.detailLabels.setting'), value: selectedPrompt.metadata.setting },
        { label: t('examplesPage.detailLabels.tone'), value: selectedPrompt.metadata.tone },
        { label: t('examplesPage.detailLabels.cameraBody'), value: selectedPrompt.metadata.cameraBody },
        { label: t('examplesPage.detailLabels.lens'), value: selectedPrompt.metadata.lens },
        { label: t('examplesPage.detailLabels.aperture'), value: selectedPrompt.metadata.aperture },
        { label: t('examplesPage.detailLabels.iso'), value: selectedPrompt.metadata.iso },
        {
          label: t('examplesPage.detailLabels.shutterSpeed'),
          value: selectedPrompt.metadata.shutterSpeed
        },
        { label: t('examplesPage.detailLabels.lighting'), value: selectedPrompt.metadata.lighting },
        { label: t('examplesPage.detailLabels.colorPalette'), value: selectedPrompt.metadata.colorPalette },
        {
          label: t('examplesPage.detailLabels.resolution'),
          value: selectedPrompt.metadata.output?.resolution
        },
        {
          label: t('examplesPage.detailLabels.aspectRatio'),
          value: selectedPrompt.metadata.output?.aspectRatio
        },
        {
          label: t('examplesPage.detailLabels.outputNotes'),
          value: selectedPrompt.metadata.output?.notes
        }
      ].filter((entry) => Boolean(entry.value))
    : []

  return (
    <div className="examples-page">
      <aside className="examples-sidebar" aria-label={t('examplesPage.heading')}>
        <div className="sidebar-card">
          <p className="eyebrow">{t('examplesPage.totalLabel', { count: examplePrompts.length })}</p>
          <h2>{t('examplesPage.heading')}</h2>
          <p className="intro-copy">{t('examplesPage.description')}</p>
        </div>

        <div className="sidebar-card">
          <label className="search-field">
            <span>{t('examplesPage.searchLabel')}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('examplesPage.searchPlaceholder')}
            />
          </label>
          <div className="tag-filter">
            <span className="tag-filter-label">{t('examplesPage.filterLabel')}</span>
            <div className="tag-filter-row">
              <button
                type="button"
                className={`tag-chip ${activeTag === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTag('all')}
              >
                {t('examplesPage.tagAll')}
              </button>
              {tagCloud.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`tag-chip ${activeTag === tag ? 'active' : ''}`}
                  onClick={() => setActiveTag(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>
      </aside>

      <section className="examples-detail">
        {!selectedPrompt ? (
          <div className="detail-empty">
            <p>{t('examplesPage.emptyState')}</p>
          </div>
        ) : (
          <>
            <div className="detail-header">
              <p className="eyebrow">
                {selectedPrompt.metadata.setting} • {selectedPrompt.metadata.tone}
              </p>
              <h2>{selectedPrompt.title}</h2>
              <p>{selectedPrompt.description}</p>
            </div>

            <div className="detail-gallery">
              <h3>{t('examplesPage.detail.galleryTitle')}</h3>
              <div className="gallery-grid">
                {selectedPrompt.images.map((image, index) => (
                  <figure key={`${selectedPrompt.id}-${index}`}>
                    <img src={image.url ?? FALLBACK_IMAGE} alt={image.caption} loading="lazy" />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <div className="detail-grid">
              <div className="detail-card">
                <div className="detail-card-header">
                  <h3>{t('examplesPage.detail.promptTitle')}</h3>
                  <button type="button" onClick={() => handleCopy(selectedPrompt.prompt, setCopyStatus)}>
                    {copyStatus === 'success'
                      ? t('examplesPage.detail.copied')
                      : copyStatus === 'error'
                        ? t('examplesPage.detail.copyFailed')
                        : t('examplesPage.detail.copyPrompt')}
                  </button>
                </div>
                <p className="prompt-text">{selectedPrompt.prompt}</p>
              </div>

              <div className="detail-card negative-card">
                <h3>{t('examplesPage.detail.negativeTitle')}</h3>
                <ul>
                  {negativeVisuals.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {negativeStyles.length > 0 && (
                  <div className="negative-styles">
                    <span>{t('examplesPage.detail.labels.excludeStyles')}</span>
                    <div>
                      {negativeStyles.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="detail-card json-card">
                <div className="detail-card-header">
                  <h3>{t('examplesPage.detail.jsonTitle')}</h3>
                  <button type="button" onClick={() => handleCopy(formattedJson, setJsonCopyStatus)}>
                    {jsonCopyStatus === 'success'
                      ? t('examplesPage.detail.jsonCopied')
                      : jsonCopyStatus === 'error'
                        ? t('examplesPage.detail.jsonCopyFailed')
                        : t('examplesPage.detail.copyJson')}
                  </button>
                </div>
                <pre>{formattedJson}</pre>
              </div>
            </div>

            <div className="meta-grid">
              <div className="detail-card">
                <h3>{t('examplesPage.detail.metaTitle')}</h3>
                <dl>
                  {metaEntries.map((entry) => (
                    <div key={entry.label} className="meta-row">
                      <dt>{entry.label}</dt>
                      <dd>{entry.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="detail-card tag-card">
                <h3>{t('examplesPage.detail.tagsTitle')}</h3>
                <div className="tag-cloud">
                  {selectedPrompt.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </section>

      <aside className="examples-list-panel">
        <div className="list-panel-header">
          <h3>{t('examplesPage.listHeading')}</h3>
          <span>{filteredPrompts.length}</span>
        </div>
        <div className="example-list">
          {filteredPrompts.length === 0 ? (
            <div className="examples-empty">
              <p>{t('examplesPage.emptyState')}</p>
            </div>
          ) : (
            filteredPrompts.map(renderCard)
          )}
        </div>
      </aside>
    </div>
  )
}

export default ExamplePromptsPage
