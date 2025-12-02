import express from 'express';
import cors from 'cors';
import { 
  getPackageByTrackingNumber, 
  getTrackingEvents,
  createPackage,
  updatePackageStatus,
  getAllPackagesForAdmin,
  searchPackages,
  getPackagesByStatus,
  generateTrackingNumber
} from './database.js';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://courier-tracking-frontend.onrender.com'
  ]
}));
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API info
app.get('/api', (req, res) => {
  res.json({
    message: 'Courier Tracking API (Simple Version)',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      tracking: 'GET /api/tracking/:trackingNumber',
      trackingHistory: 'GET /api/tracking/:trackingNumber/history',
      trackingQuery: 'POST /api/tracking/query'
    }
  });
});

// Get package by tracking number
app.get('/api/tracking/:trackingNumber', (req, res) => {
  const { trackingNumber } = req.params;
  
  try {
    const pkg = getPackageByTrackingNumber(trackingNumber);
    
    if (!pkg) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Tracking number not found',
          timestamp: new Date().toISOString()
        }
      });
    }

    res.json({
      success: true,
      data: pkg
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error.message,
        timestamp: new Date().toISOString()
      }
    });
  }
});

// Get tracking history
app.get('/api/tracking/:trackingNumber/history', (req, res) => {
  const { trackingNumber } = req.params;
  
  try {
    const events = getTrackingEvents(trackingNumber);

    res.json({
      success: true,
      data: {
        trackingNumber,
        events
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error.message,
        timestamp: new Date().toISOString()
      }
    });
  }
});

// Query multiple packages
app.post('/api/tracking/query', (req, res) => {
  const { trackingNumbers, trackingNumber } = req.body;
  
  try {
    // Handle single tracking number
    if (trackingNumber) {
      const pkg = getPackageByTrackingNumber(trackingNumber);
      
      if (!pkg) {
        return res.status(404).json({
          success: false,
          error: {
            code: 'NOT_FOUND',
            message: 'Tracking number not found',
            timestamp: new Date().toISOString()
          }
        });
      }

      return res.json({
        success: true,
        data: pkg
      });
    }

    // Handle multiple tracking numbers
    if (!Array.isArray(trackingNumbers)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'trackingNumbers must be an array',
          timestamp: new Date().toISOString()
        }
      });
    }

    if (trackingNumbers.length > 35) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Maximum 35 tracking numbers allowed',
          timestamp: new Date().toISOString()
        }
      });
    }

    const packages = [];
    const errors = [];

    for (const tn of trackingNumbers) {
      const pkg = getPackageByTrackingNumber(tn);
      
      if (pkg) {
        packages.push(pkg);
      } else {
        errors.push({
          trackingNumber: tn,
          error: 'Tracking number not found'
        });
      }
    }

    res.json({
      success: true,
      data: { packages, errors }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_ERROR',
        message: error.message,
        timestamp: new Date().toISOString()
      }
    });
  }
});

// ==================== ADMIN ENDPOINTS ====================

// Get all packages (Admin)
app.get('/api/admin/packages', (req, res) => {
  try {
    const packages = getAllPackagesForAdmin();
    res.json({
      success: true,
      data: packages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

// Search packages (Admin)
app.get('/api/admin/packages/search', (req, res) => {
  try {
    const { q } = req.query;
    const packages = q ? searchPackages(q) : getAllPackagesForAdmin();
    res.json({
      success: true,
      data: packages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

// Get packages by status (Admin)
app.get('/api/admin/packages/status/:status', (req, res) => {
  try {
    const { status } = req.params;
    const packages = getPackagesByStatus(status);
    res.json({
      success: true,
      data: packages
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

// Create new package (Admin)
app.post('/api/admin/packages', (req, res) => {
  try {
    const packageData = req.body;
    
    if (!packageData.originAddress || !packageData.destinationAddress) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Origin and destination addresses are required'
        }
      });
    }
    
    const newPackage = createPackage(packageData);
    res.status(201).json({
      success: true,
      data: newPackage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

// Generate tracking number (Admin)
app.get('/api/admin/generate-tracking-number', (req, res) => {
  try {
    const trackingNumber = generateTrackingNumber();
    res.json({
      success: true,
      data: { trackingNumber }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

// ==================== AGENT/DRIVER ENDPOINTS ====================

// Update package status (Agent/Driver)
app.post('/api/agent/update-status', (req, res) => {
  try {
    const { trackingNumber, status, location, notes } = req.body;
    
    if (!trackingNumber || !status) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Tracking number and status are required'
        }
      });
    }
    
    const updatedPackage = updatePackageStatus(trackingNumber, status, location, notes);
    
    if (!updatedPackage) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Package not found'
        }
      });
    }
    
    res.json({
      success: true,
      data: updatedPackage
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

// Scan package (Agent/Driver)
app.post('/api/agent/scan', (req, res) => {
  try {
    const { trackingNumber, status, location, notes } = req.body;
    
    const pkg = getPackageByTrackingNumber(trackingNumber);
    
    if (!pkg) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Package not found. Please check the tracking number.'
        }
      });
    }
    
    const updatedPackage = updatePackageStatus(trackingNumber, status, location, notes);
    
    res.json({
      success: true,
      data: updatedPackage,
      message: 'Package scanned successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: { code: 'INTERNAL_ERROR', message: error.message }
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📦 API available at http://localhost:${PORT}/api`);
  console.log(`❤️  Health check at http://localhost:${PORT}/health`);
  console.log(`👤 Admin API at http://localhost:${PORT}/api/admin`);
  console.log(`🚚 Agent API at http://localhost:${PORT}/api/agent\n`);
});
