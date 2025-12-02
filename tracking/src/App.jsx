import { useState } from 'react'
import './App.css'
import TrackingInput from './components/TrackingInput'
import TrackingResults from './components/TrackingResults'
import AdminDashboard from './pages/AdminDashboard'
import DriverApp from './pages/DriverApp'

function App() {
  const [trackingData, setTrackingData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [currentPage, setCurrentPage] = useState('customer') // customer, admin, driver

  const handleTrack = async (trackingNumbers) => {
    setLoading(true)
    setError(null)
    setTrackingData(null)

    try {
      const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000') + '/api/tracking'
      
      // If single tracking number
      if (trackingNumbers.length === 1) {
        const response = await fetch(`${API_URL}/${trackingNumbers[0]}`)
        const data = await response.json()
        
        if (!response.ok) {
          throw new Error(data.error?.message || 'Failed to fetch tracking data')
        }
        
        // Get history
        const historyResponse = await fetch(`${API_URL}/${trackingNumbers[0]}/history`)
        const historyData = await historyResponse.json()
        
        setTrackingData({
          packages: [data.data],
          history: historyData.success ? historyData.data.events : [],
          errors: []
        })
      } else {
        // Multiple tracking numbers
        const response = await fetch(`${API_URL}/query`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ trackingNumbers })
        })
        
        const data = await response.json()
        
        if (!response.ok) {
          throw new Error(data.error?.message || 'Failed to fetch tracking data')
        }
        
        setTrackingData({
          packages: data.data.packages,
          errors: data.data.errors,
          history: []
        })
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'admin':
        return <AdminDashboard />;
      case 'driver':
        return <DriverApp />;
      default:
        return (
          <>
            <header className="app-header">
              <h1>📦 Courier Tracking System</h1>
              <p>Track your packages in real-time</p>
            </header>
            <main className="app-main">
              <TrackingInput onTrack={handleTrack} loading={loading} />
              
              {error && (
                <div className="error-message">
                  <strong>Error:</strong> {error}
                </div>
              )}
              
              {trackingData && (
                <TrackingResults 
                  packages={trackingData.packages}
                  history={trackingData.history}
                  errors={trackingData.errors}
                />
              )}
            </main>
          </>
        );
    }
  };

  return (
    <div className="app">
      <nav className="app-nav">
        <button 
          className={currentPage === 'customer' ? 'active' : ''}
          onClick={() => setCurrentPage('customer')}
        >
          👤 Customer Tracking
        </button>
        <button 
          className={currentPage === 'driver' ? 'active' : ''}
          onClick={() => setCurrentPage('driver')}
        >
          🚚 Driver App
        </button>
        <button 
          className={currentPage === 'admin' ? 'active' : ''}
          onClick={() => setCurrentPage('admin')}
        >
          👨‍💼 Admin Dashboard
        </button>
      </nav>

      {renderPage()}

      <footer className="app-footer">
        <p>Courier Tracking System v1.0</p>
      </footer>
    </div>
  )
}

export default App
