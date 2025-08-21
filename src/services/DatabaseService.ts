import { Pool } from 'pg';
import { validateUser, validateFamily, validateChore } from '../lib/validation';

export class DatabaseService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool();
  }

  async query(sql: string, params: any[]) {
    const client = await this.pool.connect();
    try {
      return await client.query(sql, params);
    } catch (error) {
      console.error('Database query error', error);
      throw error;
    } finally {
      client.release();
    }
  }

  async createUser(userData: any) {
    validateUser(userData);
    const { name, role, email, passwordHash } = userData;
    const sql = `INSERT INTO Users (Name, Role, Email, PasswordHash) VALUES ($1, $2, $3, $4) RETURNING UserID`;
    return this.query(sql, [name, role, email, passwordHash]);
  }

  async getFamilyDetails(familyId: number) {
    const sql = `SELECT * FROM Families WHERE FamilyID = $1`;
    return this.query(sql, [familyId]);
  }

  async createChore(choreData: any) {
    validateChore(choreData);
    const { familyId, description, assignedTo, dueDate, status } = choreData;
    const sql = `INSERT INTO Chores (FamilyID, Description, AssignedTo, DueDate, Status) VALUES ($1, $2, $3, $4, $5) RETURNING ChoreID`;
    return this.query(sql, [familyId, description, assignedTo, dueDate, status]);
  }

  // More methods for other features...
}