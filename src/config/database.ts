/* Database configuration */
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: DATABASE_URL,
});

export const query = (text, params) => pool.query(text, params);
export default pool;