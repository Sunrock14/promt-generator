import { useState } from 'react'
import './RightPanel.css'
import { useTranslation } from '../i18n/TranslationProvider'

const RightPanel = ({ jsonOutput, setJsonOutput, clearAll }) => {
  const [copyStatus, setCopyStatus] = useState('')
  const { t } = useTranslation()

  const copyJSON = () => {
    navigator.clipboard.writeText(jsonOutput)
      .then(() => {
        setCopyStatus('copied')
        setTimeout(() => setCopyStatus(''), 2000)
      })
      .catch(() => {
        setCopyStatus('failed')
        setTimeout(() => setCopyStatus(''), 2000)
      })
  }

  const handleJsonEdit = (e) => {
    setJsonOutput(e.target.value)
  }

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(jsonOutput)
      setJsonOutput(JSON.stringify(parsed, null, 2))
    } catch (error) {
      alert(t('rightPanel.alerts.invalidJson'))
    }
  }

  const handleClear = () => {
    if (confirm(t('rightPanel.alerts.confirmClear'))) {
      clearAll()
    }
  }

  const copyButtonLabel = copyStatus ? t(`rightPanel.notifications.${copyStatus}`) : t('rightPanel.buttons.copy')

  return (
    <div className="right-panel">
      <div className="json-header">
        <h2>{t('rightPanel.title')}</h2>
        <div className="button-group">
          <button className="format-btn" onClick={formatJSON} disabled={!jsonOutput}>
            {t('rightPanel.buttons.format')}
          </button>
          <button className="copy-btn" onClick={copyJSON} disabled={!jsonOutput}>
            {copyButtonLabel}
          </button>
          <button className="clear-btn" onClick={handleClear}>
            {t('rightPanel.buttons.clear')}
          </button>
        </div>
      </div>
      <textarea
        className="json-output"
        value={jsonOutput}
        onChange={handleJsonEdit}
        placeholder={t('common.placeholders.jsonOutput')}
      />
    </div>
  )
}

export default RightPanel
