// Core data types for the Courier Tracking System

export enum DeliveryStatus {
  CREATED = 'CREATED',
  PICKED_UP = 'PICKED_UP',
  IN_TRANSIT = 'IN_TRANSIT',
  OUT_FOR_DELIVERY = 'OUT_FOR_DELIVERY',
  DELIVERED = 'DELIVERED',
  EXCEPTION = 'EXCEPTION',
  RETURNED = 'RETURNED'
}

export enum ServiceType {
  STANDARD = 'STANDARD',
  EXPRESS = 'EXPRESS',
  OVERNIGHT = 'OVERNIGHT',
  INTERNATIONAL = 'INTERNATIONAL'
}

export enum ScanPointType {
  ORIGIN_FACILITY = 'ORIGIN_FACILITY',
  SORTING_FACILITY = 'SORTING_FACILITY',
  TRANSIT_HUB = 'TRANSIT_HUB',
  DESTINATION_FACILITY = 'DESTINATION_FACILITY',
  DELIVERY_VEHICLE = 'DELIVERY_VEHICLE'
}

export enum ExceptionType {
  ADDRESS_ISSUE = 'ADDRESS_ISSUE',
  RECIPIENT_UNAVAILABLE = 'RECIPIENT_UNAVAILABLE',
  WEATHER_DELAY = 'WEATHER_DELAY',
  DAMAGED = 'DAMAGED',
  LOST = 'LOST',
  CUSTOMS_DELAY = 'CUSTOMS_DELAY'
}

export interface Location {
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Dimensions {
  length: number;
  width: number;
  height: number;
  unit: 'cm' | 'in';
}

export interface ScanPoint {
  id: string;
  name: string;
  type: ScanPointType;
  location: Location;
}

export interface Package {
  id: string;
  trackingNumber: string;
  status: DeliveryStatus;
  serviceType: ServiceType;
  originAddress: Address;
  destinationAddress: Address;
  currentLocation?: Location;
  estimatedDelivery: Date;
  actualDelivery?: Date;
  weight: number;
  dimensions: Dimensions;
  createdAt: Date;
  updatedAt: Date;
}

export interface TrackingEvent {
  id: string;
  packageId: string;
  trackingNumber: string;
  status: DeliveryStatus;
  location: Location;
  scanPoint: ScanPoint;
  timestamp: Date;
  agentId?: string;
  notes?: string;
  exceptionType?: ExceptionType;
  createdAt: Date;
}

export interface ProofOfDelivery {
  id: string;
  packageId: string;
  deliveryTimestamp: Date;
  deliveryLocation: Location;
  recipientName?: string;
  signatureImageUrl?: string;
  photoUrl?: string;
  deliveryNotes?: string;
  agentId: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ErrorResponse;
}

export interface ErrorResponse {
  code: string;
  message: string;
  details?: Record<string, any>;
  timestamp: string;
}

export interface TrackingQueryResult {
  packages: Package[];
  errors: Array<{ trackingNumber: string; error: string }>;
}
