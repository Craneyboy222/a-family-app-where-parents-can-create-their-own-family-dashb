import { Pool } from 'pg';

const pool = new Pool();

export const query = async (text: string, params?: any[]) => {
  const client = await pool.connect();
  try {
    return await client.query(text, params);
  } catch (e) {
    console.error('Database query error', e);
    throw e;
  } finally {
    client.release();
  }
};