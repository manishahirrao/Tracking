import './TrackingResults.css'

function TrackingResults({ packages, history, errors }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getStatusColor = (status) => {
    const colors = {
      CREATED: '#6c757d',
      PICKED_UP: '#0dcaf0',
      IN_TRANSIT: '#0d6efd',
      OUT_FOR_DELIVERY: '#ffc107',
      DELIVERED: '#198754',
      EXCEPTION: '#dc3545',
      RETURNED: '#6c757d'
    }
    return colors[status] || '#6c757d'
  }

  const getStatusIcon = (status) => {
    const icons = {
      CREATED: '📝',
      PICKED_UP: '📤',
      IN_TRANSIT: '🚚',
      OUT_FOR_DELIVERY: '🚛',
      DELIVERED: '✅',
      EXCEPTION: '⚠️',
      RETURNED: '↩️'
    }
    return icons[status] || '📦'
  }

  return (
    <div className="tracking-results">
      {/* Display errors if any */}
      {errors && errors.length > 0 && (
        <div className="errors-section">
          <h3>⚠️ Errors</h3>
          {errors.map((error, index) => (
            <div key={index} className="error-item">
              <strong>{error.trackingNumber}:</strong> {error.error}
            </div>
          ))}
        </div>
      )}

      {/* Display packages */}
      {packages && packages.length > 0 && (
        <div className="packages-section">
          {packages.map((pkg, index) => (
            <div key={index} className="package-card">
              <div className="package-header">
                <h2>
                  {getStatusIcon(pkg.status)} {pkg.trackingNumber}
                </h2>
                <span 
                  className="status-badge"
                  style={{ backgroundColor: getStatusColor(pkg.status) }}
                >
                  {pkg.status.replace(/_/g, ' ')}
                </span>
              </div>

              <div className="package-details">
                <div className="detail-row">
                  <span className="label">Service Type:</span>
                  <span className="value">{pkg.serviceType}</span>
                </div>

                <div className="detail-row">
                  <span className="label">Origin:</span>
                  <span className="value">
                    {pkg.originAddress.city}, {pkg.originAddress.state}
                  </span>
                </div>

                <div className="detail-row">
                  <span className="label">Destination:</span>
                  <span className="value">
                    {pkg.destinationAddress.city}, {pkg.destinationAddress.state}
                  </span>
                </div>

                {pkg.currentLocation && (
                  <div className="detail-row">
                    <span className="label">Current Location:</span>
                    <span className="value">
                      {pkg.currentLocation.city}, {pkg.currentLocation.state}
                    </span>
                  </div>
                )}

                <div className="detail-row">
                  <span className="label">Estimated Delivery:</span>
                  <span className="value">{formatDate(pkg.estimatedDelivery)}</span>
                </div>

                {pkg.actualDelivery && (
                  <div className="detail-row">
                    <span className="label">Delivered On:</span>
                    <span className="value delivered">{formatDate(pkg.actualDelivery)}</span>
                  </div>
                )}

                <div className="detail-row">
                  <span className="label">Weight:</span>
                  <span className="value">{pkg.weight} kg</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Display tracking history for single package */}
      {history && history.length > 0 && (
        <div className="history-section">
          <h3>📋 Tracking History</h3>
          <div className="timeline">
            {history.map((event, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker" style={{ backgroundColor: getStatusColor(event.status) }}>
                  {getStatusIcon(event.status)}
                </div>
                <div className="timeline-content">
                  <div className="timeline-header">
                    <strong>{event.status.replace(/_/g, ' ')}</strong>
                    <span className="timeline-date">{formatDate(event.timestamp)}</span>
                  </div>
                  <div className="timeline-location">
                    📍 {event.location.city}, {event.location.state}
                  </div>
                  {event.notes && (
                    <div className="timeline-notes">{event.notes}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* No results message */}
      {packages && packages.length === 0 && (!errors || errors.length === 0) && (
        <div className="no-results">
          <p>No tracking information found.</p>
        </div>
      )}
    </div>
  )
}

export default TrackingResults
