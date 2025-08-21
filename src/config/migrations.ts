/* Migration configuration */
import { migrate } from 'postgres-migrations';
import pool from './database';

export const runMigrations = async () => {
  const client = await pool.connect();
  try {
    await migrate({ client }, 'migrations');
  } finally {
    client.release();
  }
};