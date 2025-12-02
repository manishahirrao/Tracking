import { Location } from '../types/index.js';

export class ProofOfDelivery {
  constructor(
    public id: string,
    public packageId: string,
    public deliveryTimestamp: Date,
    public deliveryLocation: Location,
    public agentId: string,
    public createdAt: Date,
    public recipientName?: string,
    public signatureImageUrl?: string,
    public photoUrl?: string,
    public deliveryNotes?: string
  ) {}

  /**
   * Check if signature is available
   */
  hasSignature(): boolean {
    return !!this.signatureImageUrl;
  }

  /**
   * Check if photo is available
   */
  hasPhoto(): boolean {
    return !!this.photoUrl;
  }

  /**
   * Check if any proof is available
   */
  hasProof(): boolean {
    return this.hasSignature() || this.hasPhoto();
  }

  /**
   * Convert to JSON representation
   */
  toJSON() {
    return {
      id: this.id,
      packageId: this.packageId,
      deliveryTimestamp: this.deliveryTimestamp.toISOString(),
      deliveryLocation: this.deliveryLocation,
      recipientName: this.recipientName,
      signatureImageUrl: this.signatureImageUrl,
      photoUrl: this.photoUrl,
      deliveryNotes: this.deliveryNotes,
      agentId: this.agentId,
      createdAt: this.createdAt.toISOString(),
    };
  }

  /**
   * Create ProofOfDelivery from database row
   */
  static fromDatabaseRow(row: any): ProofOfDelivery {
    return new ProofOfDelivery(
      row.id,
      row.package_id,
      new Date(row.delivery_timestamp),
      {
        latitude: parseFloat(row.latitude),
        longitude: parseFloat(row.longitude),
        address: row.address,
        city: row.city,
        state: row.state,
        zipCode: row.zip_code,
        country: row.country,
      },
      row.agent_id,
      new Date(row.created_at),
      row.recipient_name,
      row.signature_image_url,
      row.photo_url,
      row.delivery_notes
    );
  }
}
