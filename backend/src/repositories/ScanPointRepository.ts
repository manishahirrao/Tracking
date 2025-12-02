import { pool } from '../config/database.js';
import { ScanPoint } from '../models/ScanPoint.js';
import { ScanPointType, Location } from '../types/index.js';
import { v4 as uuidv4 } from 'uuid';

export class ScanPointRepository {
  /**
   * Create a new scan point
   */
  async create(
    name: string,
    type: ScanPointType,
    location: Location
  ): Promise<ScanPoint> {
    const id = uuidv4();

    const query = `
      INSERT INTO scan_points (
        id, name, type,
        latitude, longitude, address, city, state, zip_code, country,
        created_at
      ) VALUES (
        $1, $2, $3,
        $4, $5, $6, $7, $8, $9, $10,
        NOW()
      )
      RETURNING *
    `;

    const values = [
      id,
      name,
      type,
      location.latitude,
      location.longitude,
      location.address,
      location.city,
      location.state,
      location.zipCode,
      location.country,
    ];

    const result = await pool.query(query, values);
    return ScanPoint.fromDatabaseRow(result.rows[0]);
  }

  /**
   * Find scan point by ID
   */
  async findById(id: string): Promise<ScanPoint | null> {
    const query = `SELECT * FROM scan_points WHERE id = $1`;
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return null;
    }

    return ScanPoint.fromDatabaseRow(result.rows[0]);
  }

  /**
   * Find scan points by type
   */
  async findByType(type: ScanPointType): Promise<ScanPoint[]> {
    const query = `
      SELECT * FROM scan_points 
      WHERE type = $1
      ORDER BY name
    `;

    const result = await pool.query(query, [type]);
    return result.rows.map(row => ScanPoint.fromDatabaseRow(row));
  }

  /**
   * Find all scan points
   */
  async findAll(): Promise<ScanPoint[]> {
    const query = `
      SELECT * FROM scan_points 
      ORDER BY name
    `;

    const result = await pool.query(query);
    return result.rows.map(row => ScanPoint.fromDatabaseRow(row));
  }

  /**
   * Find scan points by city
   */
  async findByCity(city: string): Promise<ScanPoint[]> {
    const query = `
      SELECT * FROM scan_points 
      WHERE city ILIKE $1
      ORDER BY name
    `;

    const result = await pool.query(query, [`%${city}%`]);
    return result.rows.map(row => ScanPoint.fromDatabaseRow(row));
  }

  /**
   * Update scan point
   */
  async update(
    id: string,
    name: string,
    type: ScanPointType,
    location: Location
  ): Promise<ScanPoint | null> {
    const query = `
      UPDATE scan_points 
      SET 
        name = $1,
        type = $2,
        latitude = $3,
        longitude = $4,
        address = $5,
        city = $6,
        state = $7,
        zip_code = $8,
        country = $9
      WHERE id = $10
      RETURNING *
    `;

    const values = [
      name,
      type,
      location.latitude,
      location.longitude,
      location.address,
      location.city,
      location.state,
      location.zipCode,
      location.country,
      id,
    ];

    const result = await pool.query(query, values);
    
    if (result.rows.length === 0) {
      return null;
    }

    return ScanPoint.fromDatabaseRow(result.rows[0]);
  }

  /**
   * Delete scan point
   */
  async delete(id: string): Promise<boolean> {
    const query = `DELETE FROM scan_points WHERE id = $1`;
    const result = await pool.query(query, [id]);
    return result.rowCount !== null && result.rowCount > 0;
  }

  /**
   * Check if scan point exists
   */
  async exists(id: string): Promise<boolean> {
    const query = `SELECT EXISTS(SELECT 1 FROM scan_points WHERE id = $1)`;
    const result = await pool.query(query, [id]);
    return result.rows[0].exists;
  }
}
