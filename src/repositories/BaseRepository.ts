import { Pool } from 'pg';

export class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  // Common database operations and utilities can be implemented here
  protected async query(queryText: string, params: any[] = []): Promise<any> {
    try {
      return await this.pool.query(queryText, params);
    } catch (err) {
      // Handle errors and possibly log them
      throw new Error('Database query error');
    }
  }
}
