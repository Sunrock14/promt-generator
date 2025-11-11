import { useState } from 'react'
import './RightPanel.css'

const RightPanel = ({ jsonOutput, setJsonOutput, clearAll }) => {
  const [copyStatus, setCopyStatus] = useState('')

  const copyJSON = () => {
    navigator.clipboard.writeText(jsonOutput)
      .then(() => {
        setCopyStatus('Copied!')
        setTimeout(() => setCopyStatus(''), 2000)
      })
      .catch(() => {
        setCopyStatus('Failed to copy')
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
      alert('Invalid JSON format')
    }
  }

  const handleClear = () => {
    if (confirm('Are you sure you want to clear all fields?')) {
      clearAll()
    }
  }

  return (
    <div className="right-panel">
      <div className="json-header">
        <h2>Generated JSON</h2>
        <div className="button-group">
          <button className="format-btn" onClick={formatJSON} disabled={!jsonOutput}>
            Format
          </button>
          <button className="copy-btn" onClick={copyJSON} disabled={!jsonOutput}>
            {copyStatus || 'Copy'}
          </button>
          <button className="clear-btn" onClick={handleClear}>
            Clear
          </button>
        </div>
      </div>
      <textarea
        className="json-output"
        value={jsonOutput}
        onChange={handleJsonEdit}
        placeholder="Your generated JSON will appear here automatically. You can edit it manually..."
      />
    </div>
  )
}

export default RightPanel
