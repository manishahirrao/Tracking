import { useState } from 'react'
import './TrackingInput.css'

function TrackingInput({ onTrack, loading }) {
  const [input, setInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!input.trim()) {
      return
    }

    // Split by comma, newline, or space and filter empty strings
    const trackingNumbers = input
      .split(/[,\n\s]+/)
      .map(tn => tn.trim())
      .filter(tn => tn.length > 0)

    if (trackingNumbers.length > 0) {
      onTrack(trackingNumbers)
    }
  }

  const handleClear = () => {
    setInput('')
  }

  return (
    <div className="tracking-input-container">
      <form onSubmit={handleSubmit} className="tracking-form">
        <div className="input-group">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter tracking number(s)&#10;Example: AB123456789CD&#10;&#10;For multiple packages, separate with commas or new lines&#10;(Maximum 35 tracking numbers)"
            className="tracking-input"
            rows="4"
            disabled={loading}
          />
        </div>
        
        <div className="button-group">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={loading || !input.trim()}
          >
            {loading ? 'Tracking...' : 'Track Package'}
          </button>
          
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={handleClear}
            disabled={loading}
          >
            Clear
          </button>
        </div>
      </form>

      <div className="sample-tracking">
        <p><strong>Try these sample tracking numbers:</strong></p>
        <div className="sample-buttons">
          <button 
            className="sample-btn"
            onClick={() => setInput('AB123456789CD')}
            disabled={loading}
          >
            AB123456789CD
          </button>
          <button 
            className="sample-btn"
            onClick={() => setInput('XY987654321ZW')}
            disabled={loading}
          >
            XY987654321ZW
          </button>
          <button 
            className="sample-btn"
            onClick={() => setInput('PQ555666777RS')}
            disabled={loading}
          >
            PQ555666777RS
          </button>
        </div>
      </div>
    </div>
  )
}

export default TrackingInput
