import { DatabaseClient } from '../src/database';
import { expect } from 'chai';

describe('Database Unit Tests', () => {
  let dbClient: DatabaseClient;

  before(() => {
    dbClient = new DatabaseClient();
  });

  it('should connect to the database', async () => {
    const connection = await dbClient.connect();
    expect(connection).to.be.true;
  });

  it('should retrieve a user by ID', async () => {
    const user = await dbClient.getUserById(1);
    expect(user).to.have.property('UserID', 1);
  });

  it('should create a new family', async () => {
    const newFamily = await dbClient.createFamily('Smith');
    expect(newFamily).to.have.property('FamilyName', 'Smith');
  });
});