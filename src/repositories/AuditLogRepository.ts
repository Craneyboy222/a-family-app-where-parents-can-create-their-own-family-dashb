import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';
import { DatabaseError } from '../errors/DatabaseError';

export class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async logAction(userId: number, action: string): Promise<void> {
    try {
      await this.pool.query(
        'INSERT INTO AuditLogs (UserID, Action, Timestamp) VALUES ($1, $2, NOW())',
        [userId, action]
      );
    } catch (err) {
      throw new DatabaseError('Error logging action', err);
    }
  }

  // Additional methods to query audit logs
}
