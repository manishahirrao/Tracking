import { useState, useEffect } from 'react';
import './AdminDashboard.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function AdminDashboard() {
  const [packages, setPackages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newPackage, setNewPackage] = useState({
    originAddress: { city: '', state: '' },
    destinationAddress: { city: '', state: '' },
    serviceType: 'STANDARD',
    weight: ''
  });

  useEffect(() => {
    fetchPackages();
  }, [statusFilter]);

  const fetchPackages = async () => {
    setLoading(true);
    try {
      const url = statusFilter === 'ALL' 
        ? `${API_URL}/api/admin/packages`
        : `${API_URL}/api/admin/packages/status/${statusFilter}`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.success) {
        setPackages(data.data);
      }
    } catch (error) {
      console.error('Error fetching packages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      fetchPackages();
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/admin/packages/search?q=${searchQuery}`);
      const data = await response.json();
      
      if (data.success) {
        setPackages(data.data);
      }
    } catch (error) {
      console.error('Error searching packages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePackage = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch(`${API_URL}/api/admin/packages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newPackage,
          weight: parseFloat(newPackage.weight)
        })
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert(`Package created! Tracking Number: ${data.data.trackingNumber}`);
        setShowCreateForm(false);
        setNewPackage({
          originAddress: { city: '', state: '' },
          destinationAddress: { city: '', state: '' },
          serviceType: 'STANDARD',
          weight: ''
        });
        fetchPackages();
      }
    } catch (error) {
      console.error('Error creating package:', error);
      alert('Failed to create package');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      'CREATED': '#6b7280',
      'PICKED_UP': '#3b82f6',
      'IN_TRANSIT': '#f59e0b',
      'OUT_FOR_DELIVERY': '#8b5cf6',
      'DELIVERED': '#10b981',
      'EXCEPTION': '#ef4444'
    };
    return colors[status] || '#6b7280';
  };

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>📦 Admin Dashboard</h1>
        <button 
          className="create-btn"
          onClick={() => setShowCreateForm(!showCreateForm)}
        >
          {showCreateForm ? '✕ Cancel' : '+ Create Package'}
        </button>
      </div>

      {showCreateForm && (
        <div className="create-form-container">
          <h2>Create New Package</h2>
          <form onSubmit={handleCreatePackage} className="create-form">
            <div className="form-row">
              <div className="form-group">
                <label>Origin City</label>
                <input
                  type="text"
                  required
                  value={newPackage.originAddress.city}
                  onChange={(e) => setNewPackage({
                    ...newPackage,
                    originAddress: { ...newPackage.originAddress, city: e.target.value }
                  })}
                />
              </div>
              <div className="form-group">
                <label>Origin State</label>
                <input
                  type="text"
                  required
                  maxLength="2"
                  value={newPackage.originAddress.state}
                  onChange={(e) => setNewPackage({
                    ...newPackage,
                    originAddress: { ...newPackage.originAddress, state: e.target.value.toUpperCase() }
                  })}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Destination City</label>
                <input
                  type="text"
                  required
                  value={newPackage.destinationAddress.city}
                  onChange={(e) => setNewPackage({
                    ...newPackage,
                    destinationAddress: { ...newPackage.destinationAddress, city: e.target.value }
                  })}
                />
              </div>
              <div className="form-group">
                <label>Destination State</label>
                <input
                  type="text"
                  required
                  maxLength="2"
                  value={newPackage.destinationAddress.state}
                  onChange={(e) => setNewPackage({
                    ...newPackage,
                    destinationAddress: { ...newPackage.destinationAddress, state: e.target.value.toUpperCase() }
                  })}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Service Type</label>
                <select
                  value={newPackage.serviceType}
                  onChange={(e) => setNewPackage({ ...newPackage, serviceType: e.target.value })}
                >
                  <option value="STANDARD">Standard</option>
                  <option value="EXPRESS">Express</option>
                  <option value="OVERNIGHT">Overnight</option>
                </select>
              </div>
              <div className="form-group">
                <label>Weight (lbs)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={newPackage.weight}
                  onChange={(e) => setNewPackage({ ...newPackage, weight: e.target.value })}
                />
              </div>
            </div>

            <button type="submit" className="submit-btn">Create Package</button>
          </form>
        </div>
      )}

      <div className="search-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by tracking number or city..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch}>🔍 Search</button>
        </div>

        <div className="filter-section">
          <label>Filter by Status:</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="ALL">All Packages</option>
            <option value="CREATED">Created</option>
            <option value="PICKED_UP">Picked Up</option>
            <option value="IN_TRANSIT">In Transit</option>
            <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
            <option value="DELIVERED">Delivered</option>
            <option value="EXCEPTION">Exception</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading packages...</div>
      ) : (
        <div className="packages-table">
          <table>
            <thead>
              <tr>
                <th>Tracking Number</th>
                <th>Status</th>
                <th>Origin</th>
                <th>Destination</th>
                <th>Current Location</th>
                <th>Service Type</th>
                <th>Created</th>
                <th>Est. Delivery</th>
              </tr>
            </thead>
            <tbody>
              {packages.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ textAlign: 'center', padding: '2rem' }}>
                    No packages found
                  </td>
                </tr>
              ) : (
                packages.map((pkg) => (
                  <tr key={pkg.id}>
                    <td className="tracking-number">{pkg.trackingNumber}</td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(pkg.status) }}
                      >
                        {pkg.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td>{pkg.originAddress.city}, {pkg.originAddress.state}</td>
                    <td>{pkg.destinationAddress.city}, {pkg.destinationAddress.state}</td>
                    <td>
                      {pkg.currentLocation 
                        ? `${pkg.currentLocation.city}, ${pkg.currentLocation.state}`
                        : '-'
                      }
                    </td>
                    <td>{pkg.serviceType}</td>
                    <td>{new Date(pkg.createdAt).toLocaleDateString()}</td>
                    <td>{new Date(pkg.estimatedDelivery).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <div className="stats-section">
        <div className="stat-card">
          <h3>{packages.length}</h3>
          <p>Total Packages</p>
        </div>
        <div className="stat-card">
          <h3>{packages.filter(p => p.status === 'IN_TRANSIT').length}</h3>
          <p>In Transit</p>
        </div>
        <div className="stat-card">
          <h3>{packages.filter(p => p.status === 'OUT_FOR_DELIVERY').length}</h3>
          <p>Out for Delivery</p>
        </div>
        <div className="stat-card">
          <h3>{packages.filter(p => p.status === 'DELIVERED').length}</h3>
          <p>Delivered</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
