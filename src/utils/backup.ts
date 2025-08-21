import { exec } from 'child_process';
import { logger } from './logger';

export const backupDatabase = async () => {
  try {
    const backupCommand = `pg_dump ${process.env.DATABASE_URL} > backup.sql`;
    exec(backupCommand, (error, stdout, stderr) => {
      if (error) {
        logger.error('Error creating database backup', error);
        throw error;
      }
      logger.info('Database backup completed successfully');
    });
  } catch (err) {
    logger.error('Error executing backup', err);
    throw err;
  }
};