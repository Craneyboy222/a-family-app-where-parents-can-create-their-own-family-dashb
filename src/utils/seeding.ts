import { query } from './database';
import { logger } from './logger';

export const seedDatabase = async () => {
  try {
    await query('INSERT INTO Families (FamilyName) VALUES ($1) ON CONFLICT DO NOTHING', ['Smith']);
    await query('INSERT INTO Users (Name, Role, Email, PasswordHash) VALUES ($1, $2, $3, $4) ON CONFLICT DO NOTHING', ['John Doe', 'Parent', 'john@example.com', 'hashedpassword']);
    logger.info('Database seeded successfully');
  } catch (err) {
    logger.error('Error seeding database', err);
    throw err;
  }
};