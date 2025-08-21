import { DatabaseClient } from '../src/database';

export const familyFixture = async () => {
  const dbClient = new DatabaseClient();
  return await dbClient.createFamily('Test Family');
};

export const userFixture = async () => {
  const dbClient = new DatabaseClient();
  return await dbClient.createUser({
    name: 'Fixture User',
    email: 'fixtureuser@example.com',
    passwordHash: 'fixturepassword123',
    role: 'Child'
  });
};