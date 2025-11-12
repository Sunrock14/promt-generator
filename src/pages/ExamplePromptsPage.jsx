import { useEffect, useMemo, useState } from 'react'
import { examplePrompts } from '../datas/examplePrompts'
import './ExamplePromptsPage.css'
import { useTranslation } from '../i18n/TranslationProvider'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=70'

const ExamplePromptsPage = () => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [activeTag, setActiveTag] = useState('all')
  const [selectedId, setSelectedId] = useState(examplePrompts[0]?.id ?? null)
  const [copyStatus, setCopyStatus] = useState('')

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

  const handleCopy = async (text) => {
    if (!text) return

    if (!navigator?.clipboard) {
      setCopyStatus('error')
      setTimeout(() => setCopyStatus(''), 2000)
      return
    }

    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus('success')
    } catch (error) {
      setCopyStatus('error')
    } finally {
      setTimeout(() => setCopyStatus(''), 2000)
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
        {
          label: t('examplesPage.detailLabels.colorPalette'),
          value: selectedPrompt.metadata.colorPalette
        },
        { label: t('examplesPage.detailLabels.output'), value: selectedPrompt.metadata.output }
      ]
    : []

  return (
    <div className="examples-page">
      <section className="examples-browser" aria-label={t('examplesPage.heading')}>
        <header className="examples-intro">
          <p className="eyebrow">{t('examplesPage.totalLabel', { count: examplePrompts.length })}</p>
          <h2>{t('examplesPage.heading')}</h2>
          <p className="intro-copy">{t('examplesPage.description')}</p>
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
        </header>

        <div className="example-list">
          {filteredPrompts.length === 0 ? (
            <div className="examples-empty">
              <p>{t('examplesPage.emptyState')}</p>
            </div>
          ) : (
            filteredPrompts.map(renderCard)
          )}
        </div>
      </section>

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
                  <button type="button" onClick={() => handleCopy(selectedPrompt.prompt)}>
                    {copyStatus === 'success'
                      ? t('examplesPage.detail.copied')
                      : copyStatus === 'error'
                        ? t('examplesPage.detail.copyFailed')
                        : t('examplesPage.detail.copyPrompt')}
                  </button>
                </div>
                <p className="prompt-text">{selectedPrompt.prompt}</p>
              </div>

              <div className="detail-card">
                <h3>{t('examplesPage.detail.negativeTitle')}</h3>
                <p className="prompt-text">{selectedPrompt.negativePrompt}</p>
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
              <div className="detail-card">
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
    </div>
  )
}

export default ExamplePromptsPage
