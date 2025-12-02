import { useState } from 'react';
import './DriverApp.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function DriverApp() {
  const [trackingNumber, setTrackingNumber] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('PICKED_UP');
  const [location, setLocation] = useState({ city: '', state: '' });
  const [notes, setNotes] = useState('');
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPackage, setCurrentPackage] = useState(null);

  const statusOptions = [
    { value: 'PICKED_UP', label: '📦 Picked Up', color: '#3b82f6' },
    { value: 'IN_TRANSIT', label: '🚚 In Transit', color: '#f59e0b' },
    { value: 'OUT_FOR_DELIVERY', label: '🚗 Out for Delivery', color: '#8b5cf6' },
    { value: 'DELIVERED', label: '✅ Delivered', color: '#10b981' },
    { value: 'EXCEPTION', label: '⚠️ Exception', color: '#ef4444' }
  ];

  const handleScan = async () => {
    if (!trackingNumber.trim()) {
      setMessage({ type: 'error', text: 'Please enter a tracking number' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      // First, verify the package exists
      const response = await fetch(`${API_URL}/api/tracking/${trackingNumber}`);
      const data = await response.json();

      if (data.success) {
        setCurrentPackage(data.data);
        setMessage({ type: 'success', text: `Package found: ${trackingNumber}` });
      } else {
        setMessage({ type: 'error', text: 'Package not found. Please check the tracking number.' });
        setCurrentPackage(null);
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error scanning package' });
      setCurrentPackage(null);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (e) => {
    e.preventDefault();

    if (!currentPackage) {
      setMessage({ type: 'error', text: 'Please scan a package first' });
      return;
    }

    if (!location.city || !location.state) {
      setMessage({ type: 'error', text: 'Please enter location details' });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/agent/scan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          trackingNumber: currentPackage.trackingNumber,
          status: selectedStatus,
          location,
          notes
        })
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ 
          type: 'success', 
          text: `✅ Status updated to ${selectedStatus.replace('_', ' ')}` 
        });
        
        // Reset form
        setTrackingNumber('');
        setLocation({ city: '', state: '' });
        setNotes('');
        setCurrentPackage(null);
      } else {
        setMessage({ type: 'error', text: data.error.message });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error updating status' });
    } finally {
      setLoading(false);
    }
  };

  const captureGPS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMessage({ 
            type: 'success', 
            text: `GPS captured: ${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}` 
          });
        },
        (error) => {
          setMessage({ type: 'error', text: 'Unable to get GPS location' });
        }
      );
    } else {
      setMessage({ type: 'error', text: 'GPS not supported on this device' });
    }
  };

  return (
    <div className="driver-app">
      <div className="driver-header">
        <h1>🚚 Driver App</h1>
        <p>Scan and update package status</p>
      </div>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      <div className="scan-section">
        <h2>📱 Scan Package</h2>
        <div className="scan-input">
          <input
            type="text"
            placeholder="Enter tracking number"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
            onKeyPress={(e) => e.key === 'Enter' && handleScan()}
          />
          <button onClick={handleScan} disabled={loading}>
            {loading ? '⏳' : '🔍'} Scan
          </button>
        </div>
      </div>

      {currentPackage && (
        <div className="package-info">
          <h3>📦 Package Details</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Tracking Number:</span>
              <span className="value">{currentPackage.trackingNumber}</span>
            </div>
            <div className="info-item">
              <span className="label">Current Status:</span>
              <span className="value status">{currentPackage.status.replace('_', ' ')}</span>
            </div>
            <div className="info-item">
              <span className="label">Origin:</span>
              <span className="value">
                {currentPackage.originAddress.city}, {currentPackage.originAddress.state}
              </span>
            </div>
            <div className="info-item">
              <span className="label">Destination:</span>
              <span className="value">
                {currentPackage.destinationAddress.city}, {currentPackage.destinationAddress.state}
              </span>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleUpdateStatus} className="update-form">
        <h2>📝 Update Status</h2>

        <div className="form-group">
          <label>New Status</label>
          <div className="status-buttons">
            {statusOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                className={`status-btn ${selectedStatus === option.value ? 'active' : ''}`}
                style={{
                  borderColor: selectedStatus === option.value ? option.color : '#d1d5db',
                  backgroundColor: selectedStatus === option.value ? option.color : 'white',
                  color: selectedStatus === option.value ? 'white' : '#374151'
                }}
                onClick={() => setSelectedStatus(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Current City *</label>
            <input
              type="text"
              required
              value={location.city}
              onChange={(e) => setLocation({ ...location, city: e.target.value })}
              placeholder="e.g., Baltimore"
            />
          </div>
          <div className="form-group">
            <label>State *</label>
            <input
              type="text"
              required
              maxLength="2"
              value={location.state}
              onChange={(e) => setLocation({ ...location, state: e.target.value.toUpperCase() })}
              placeholder="e.g., MD"
            />
          </div>
        </div>

        <div className="form-group">
          <label>Notes (Optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any additional notes..."
            rows="3"
          />
        </div>

        <div className="button-group">
          <button 
            type="button" 
            className="gps-btn"
            onClick={captureGPS}
          >
            📍 Capture GPS
          </button>
          <button 
            type="submit" 
            className="submit-btn"
            disabled={loading || !currentPackage}
          >
            {loading ? '⏳ Updating...' : '✅ Update Status'}
          </button>
        </div>
      </form>

      <div className="quick-actions">
        <h3>⚡ Quick Actions</h3>
        <div className="action-buttons">
          <button onClick={() => { setSelectedStatus('PICKED_UP'); captureGPS(); }}>
            📦 Quick Pickup
          </button>
          <button onClick={() => { setSelectedStatus('IN_TRANSIT'); captureGPS(); }}>
            🚚 Quick Transit
          </button>
          <button onClick={() => { setSelectedStatus('DELIVERED'); captureGPS(); }}>
            ✅ Quick Delivery
          </button>
        </div>
      </div>
    </div>
  );
}

export default DriverApp;
