import { DatabaseClient } from '../src/database';

export const createTestUser = async () => {
  const dbClient = new DatabaseClient();
  return await dbClient.createUser({
    name: 'Test User',
    email: 'testuser@example.com',
    passwordHash: 'hashedpassword123',
    role: 'Parent'
  });
};