import { Pool } from 'pg';

export class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      max: 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 2000,
    });
  }

  getPool() {
    return this.pool;
  }
}