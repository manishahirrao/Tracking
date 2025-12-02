// Simple in-memory database (no compilation needed!)
// In production, replace this with a real database

let packages = [
  {
    id: '1',
    trackingNumber: 'AB123456789CD',
    status: 'IN_TRANSIT',
    serviceType: 'EXPRESS',
    originAddress: { city: 'New York', state: 'NY' },
    destinationAddress: { city: 'Washington', state: 'DC' },
    currentLocation: { city: 'Baltimore', state: 'MD' },
    estimatedDelivery: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    actualDelivery: null,
    weight: 5.5,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '2',
    trackingNumber: 'XY987654321ZW',
    status: 'OUT_FOR_DELIVERY',
    serviceType: 'STANDARD',
    originAddress: { city: 'Philadelphia', state: 'PA' },
    destinationAddress: { city: 'Washington', state: 'DC' },
    currentLocation: { city: 'Washington', state: 'DC' },
    estimatedDelivery: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    actualDelivery: null,
    weight: 3.2,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: '3',
    trackingNumber: 'PQ555666777RS',
    status: 'DELIVERED',
    serviceType: 'OVERNIGHT',
    originAddress: { city: 'New York', state: 'NY' },
    destinationAddress: { city: 'Washington', state: 'DC' },
    currentLocation: { city: 'Washington', state: 'DC' },
    estimatedDelivery: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    actualDelivery: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    weight: 2.1,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    updatedAt: new Date().toISOString()
  }
];

let trackingEvents = [
  { id: '1', packageId: '1', trackingNumber: 'AB123456789CD', status: 'CREATED', location: { city: 'New York', state: 'NY' }, timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Package created' },
  { id: '2', packageId: '1', trackingNumber: 'AB123456789CD', status: 'PICKED_UP', location: { city: 'New York', state: 'NY' }, timestamp: new Date(Date.now() - 2.5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Picked up from origin' },
  { id: '3', packageId: '1', trackingNumber: 'AB123456789CD', status: 'IN_TRANSIT', location: { city: 'Philadelphia', state: 'PA' }, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), notes: 'In transit' },
  { id: '4', packageId: '1', trackingNumber: 'AB123456789CD', status: 'IN_TRANSIT', location: { city: 'Baltimore', state: 'MD' }, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Arrived at sorting facility' },
  
  { id: '5', packageId: '2', trackingNumber: 'XY987654321ZW', status: 'CREATED', location: { city: 'Philadelphia', state: 'PA' }, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Package created' },
  { id: '6', packageId: '2', trackingNumber: 'XY987654321ZW', status: 'IN_TRANSIT', location: { city: 'Washington', state: 'DC' }, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Arrived at destination facility' },
  { id: '7', packageId: '2', trackingNumber: 'XY987654321ZW', status: 'OUT_FOR_DELIVERY', location: { city: 'Washington', state: 'DC' }, timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), notes: 'Out for delivery' },
  
  { id: '8', packageId: '3', trackingNumber: 'PQ555666777RS', status: 'CREATED', location: { city: 'New York', state: 'NY' }, timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Package created' },
  { id: '9', packageId: '3', trackingNumber: 'PQ555666777RS', status: 'IN_TRANSIT', location: { city: 'Washington', state: 'DC' }, timestamp: new Date(Date.now() - 1.5 * 24 * 60 * 60 * 1000).toISOString(), notes: 'In transit' },
  { id: '10', packageId: '3', trackingNumber: 'PQ555666777RS', status: 'OUT_FOR_DELIVERY', location: { city: 'Washington', state: 'DC' }, timestamp: new Date(Date.now() - 1.1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Out for delivery' },
  { id: '11', packageId: '3', trackingNumber: 'PQ555666777RS', status: 'DELIVERED', location: { city: 'Washington', state: 'DC' }, timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), notes: 'Delivered successfully' }
];

export function getPackageByTrackingNumber(trackingNumber) {
  return packages.find(p => p.trackingNumber === trackingNumber);
}

export function getTrackingEvents(trackingNumber) {
  return trackingEvents
    .filter(e => e.trackingNumber === trackingNumber)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
}

export function getAllPackages() {
  return packages;
}


// Generate tracking number
export function generateTrackingNumber() {
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const getRandomLetter = () => letters[Math.floor(Math.random() * letters.length)];
  const getRandomDigit = () => Math.floor(Math.random() * 10);
  
  const prefix = getRandomLetter() + getRandomLetter();
  const digits = Array.from({ length: 9 }, () => getRandomDigit()).join('');
  const suffix = getRandomLetter() + getRandomLetter();
  
  return `${prefix}${digits}${suffix}`;
}

// Create new package
export function createPackage(packageData) {
  const newPackage = {
    id: String(packages.length + 1),
    trackingNumber: packageData.trackingNumber || generateTrackingNumber(),
    status: 'CREATED',
    serviceType: packageData.serviceType || 'STANDARD',
    originAddress: packageData.originAddress,
    destinationAddress: packageData.destinationAddress,
    currentLocation: null,
    estimatedDelivery: packageData.estimatedDelivery || new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    actualDelivery: null,
    weight: packageData.weight,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  packages.push(newPackage);
  
  // Create initial tracking event
  addTrackingEvent({
    packageId: newPackage.id,
    trackingNumber: newPackage.trackingNumber,
    status: 'CREATED',
    location: packageData.originAddress,
    timestamp: new Date().toISOString(),
    notes: 'Package created and ready for pickup'
  });
  
  return newPackage;
}

// Update package status
export function updatePackageStatus(trackingNumber, status, location, notes) {
  const pkg = packages.find(p => p.trackingNumber === trackingNumber);
  
  if (!pkg) {
    return null;
  }
  
  pkg.status = status;
  pkg.updatedAt = new Date().toISOString();
  
  if (location) {
    pkg.currentLocation = location;
  }
  
  if (status === 'DELIVERED') {
    pkg.actualDelivery = new Date().toISOString();
  }
  
  // Add tracking event
  addTrackingEvent({
    packageId: pkg.id,
    trackingNumber: pkg.trackingNumber,
    status,
    location: location || pkg.currentLocation || pkg.originAddress,
    timestamp: new Date().toISOString(),
    notes: notes || `Status updated to ${status}`
  });
  
  return pkg;
}

// Add tracking event
export function addTrackingEvent(eventData) {
  const newEvent = {
    id: String(trackingEvents.length + 1),
    packageId: eventData.packageId,
    trackingNumber: eventData.trackingNumber,
    status: eventData.status,
    location: eventData.location,
    timestamp: eventData.timestamp || new Date().toISOString(),
    notes: eventData.notes || ''
  };
  
  trackingEvents.push(newEvent);
  return newEvent;
}

// Get all packages (for admin)
export function getAllPackagesForAdmin() {
  return packages.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

// Search packages
export function searchPackages(query) {
  const lowerQuery = query.toLowerCase();
  return packages.filter(p => 
    p.trackingNumber.toLowerCase().includes(lowerQuery) ||
    p.originAddress.city.toLowerCase().includes(lowerQuery) ||
    p.destinationAddress.city.toLowerCase().includes(lowerQuery)
  );
}

// Get packages by status
export function getPackagesByStatus(status) {
  return packages.filter(p => p.status === status);
}

// Delete package (for testing)
export function deletePackage(trackingNumber) {
  const index = packages.findIndex(p => p.trackingNumber === trackingNumber);
  if (index > -1) {
    packages.splice(index, 1);
    trackingEvents = trackingEvents.filter(e => e.trackingNumber !== trackingNumber);
    return true;
  }
  return false;
}
