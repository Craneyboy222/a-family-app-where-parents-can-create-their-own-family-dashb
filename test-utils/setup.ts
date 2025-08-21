import { DatabaseClient } from '../src/database';

beforeAll(async () => {
  const dbClient = new DatabaseClient();
  await dbClient.connect();
});

afterAll(async () => {
  const dbClient = new DatabaseClient();
  await dbClient.disconnect();
});