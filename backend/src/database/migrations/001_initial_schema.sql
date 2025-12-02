-- Initial database schema for Courier Tracking System

-- Create enum types
CREATE TYPE delivery_status AS ENUM (
  'CREATED',
  'PICKED_UP',
  'IN_TRANSIT',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'EXCEPTION',
  'RETURNED'
);

CREATE TYPE service_type AS ENUM (
  'STANDARD',
  'EXPRESS',
  'OVERNIGHT',
  'INTERNATIONAL'
);

CREATE TYPE scan_point_type AS ENUM (
  'ORIGIN_FACILITY',
  'SORTING_FACILITY',
  'TRANSIT_HUB',
  'DESTINATION_FACILITY',
  'DELIVERY_VEHICLE'
);

CREATE TYPE exception_type AS ENUM (
  'ADDRESS_ISSUE',
  'RECIPIENT_UNAVAILABLE',
  'WEATHER_DELAY',
  'DAMAGED',
  'LOST',
  'CUSTOMS_DELAY'
);

-- Packages table
CREATE TABLE packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tracking_number VARCHAR(20) UNIQUE NOT NULL,
  status delivery_status NOT NULL DEFAULT 'CREATED',
  service_type service_type NOT NULL DEFAULT 'STANDARD',
  
  -- Origin address
  origin_street VARCHAR(255) NOT NULL,
  origin_city VARCHAR(100) NOT NULL,
  origin_state VARCHAR(100) NOT NULL,
  origin_zip_code VARCHAR(20) NOT NULL,
  origin_country VARCHAR(100) NOT NULL,
  
  -- Destination address
  dest_street VARCHAR(255) NOT NULL,
  dest_city VARCHAR(100) NOT NULL,
  dest_state VARCHAR(100) NOT NULL,
  dest_zip_code VARCHAR(20) NOT NULL,
  dest_country VARCHAR(100) NOT NULL,
  
  -- Current location (optional)
  current_latitude DECIMAL(10, 8),
  current_longitude DECIMAL(11, 8),
  current_address VARCHAR(255),
  current_city VARCHAR(100),
  current_state VARCHAR(100),
  current_zip_code VARCHAR(20),
  current_country VARCHAR(100),
  
  -- Delivery information
  estimated_delivery TIMESTAMP NOT NULL,
  actual_delivery TIMESTAMP,
  
  -- Package details
  weight DECIMAL(10, 2) NOT NULL,
  length DECIMAL(10, 2) NOT NULL,
  width DECIMAL(10, 2) NOT NULL,
  height DECIMAL(10, 2) NOT NULL,
  dimension_unit VARCHAR(5) NOT NULL DEFAULT 'cm',
  
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Scan points table
CREATE TABLE scan_points (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  type scan_point_type NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  zip_code VARCHAR(20) NOT NULL,
  country VARCHAR(100) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Tracking events table
CREATE TABLE tracking_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  tracking_number VARCHAR(20) NOT NULL,
  status delivery_status NOT NULL,
  scan_point_id UUID REFERENCES scan_points(id),
  
  -- Location information
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  zip_code VARCHAR(20) NOT NULL,
  country VARCHAR(100) NOT NULL,
  
  timestamp TIMESTAMP NOT NULL DEFAULT NOW(),
  agent_id UUID,
  notes TEXT,
  exception_type exception_type,
  
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Proof of delivery table
CREATE TABLE proof_of_delivery (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  package_id UUID NOT NULL REFERENCES packages(id) ON DELETE CASCADE,
  delivery_timestamp TIMESTAMP NOT NULL,
  
  -- Delivery location
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  zip_code VARCHAR(20) NOT NULL,
  country VARCHAR(100) NOT NULL,
  
  recipient_name VARCHAR(255),
  signature_image_url VARCHAR(500),
  photo_url VARCHAR(500),
  delivery_notes TEXT,
  agent_id UUID NOT NULL,
  
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX idx_packages_tracking_number ON packages(tracking_number);
CREATE INDEX idx_packages_status ON packages(status);
CREATE INDEX idx_packages_created_at ON packages(created_at);
CREATE INDEX idx_tracking_events_package_id ON tracking_events(package_id);
CREATE INDEX idx_tracking_events_tracking_number ON tracking_events(tracking_number);
CREATE INDEX idx_tracking_events_timestamp ON tracking_events(timestamp);
CREATE INDEX idx_proof_of_delivery_package_id ON proof_of_delivery(package_id);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for packages table
CREATE TRIGGER update_packages_updated_at
  BEFORE UPDATE ON packages
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
