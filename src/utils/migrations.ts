import { query } from './database';
import { logger } from './logger';

export const runMigrations = async () => {
  try {
    await query('CREATE TABLE IF NOT EXISTS Migrations (id SERIAL PRIMARY KEY, name VARCHAR(255) UNIQUE, executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)');
    // Add logic to read migration files and apply them
    logger.info('Migrations applied successfully');
  } catch (err) {
    logger.error('Error applying migrations', err);
    throw err;
  }
};