import { ScanPointType, Location } from '../types/index.js';

export class ScanPoint {
  constructor(
    public id: string,
    public name: string,
    public type: ScanPointType,
    public location: Location,
    public createdAt: Date
  ) {}

  /**
   * Check if this is a delivery vehicle
   */
  isDeliveryVehicle(): boolean {
    return this.type === ScanPointType.DELIVERY_VEHICLE;
  }

  /**
   * Check if this is a facility
   */
  isFacility(): boolean {
    return this.type !== ScanPointType.DELIVERY_VEHICLE;
  }

  /**
   * Convert to JSON representation
   */
  toJSON() {
    return {
      id: this.id,
      name: this.name,
      type: this.type,
      location: this.location,
      createdAt: this.createdAt.toISOString(),
    };
  }

  /**
   * Create ScanPoint from database row
   */
  static fromDatabaseRow(row: any): ScanPoint {
    return new ScanPoint(
      row.id,
      row.name,
      row.type as ScanPointType,
      {
        latitude: parseFloat(row.latitude),
        longitude: parseFloat(row.longitude),
        address: row.address,
        city: row.city,
        state: row.state,
        zipCode: row.zip_code,
        country: row.country,
      },
      new Date(row.created_at)
    );
  }
}
