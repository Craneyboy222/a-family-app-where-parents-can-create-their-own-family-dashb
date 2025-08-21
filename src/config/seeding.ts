/* Seeding configuration */
import { query } from './database';

export const seedDatabase = async () => {
  const users = [
    { name: 'John Doe', email: 'john@example.com', passwordHash: 'hashedpassword', role: 'Parent' },
  ];
  for (const user of users) {
    await query('INSERT INTO Users (Name, Email, PasswordHash, Role) VALUES ($1, $2, $3, $4)', [user.name, user.email, user.passwordHash, user.role]);
  }
};