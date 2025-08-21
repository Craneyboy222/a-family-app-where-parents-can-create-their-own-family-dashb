import { Pool } from 'pg';

const pool = new Pool({
  max: 20,
  connectionTimeoutMillis: 0,
  idleTimeoutMillis: 0,
});

export const query = (text: string, params?: any[]) => {
  return pool.query(text, params);
};

export const optimizeDatabase = async () => {
  await query('CREATE INDEX IF NOT EXISTS idx_familyId ON FamilyMembers(familyId);');
  await query('CREATE INDEX IF NOT EXISTS idx_userId ON PocketMoney(userId);');
  // Add more indices as needed
};

export default pool;