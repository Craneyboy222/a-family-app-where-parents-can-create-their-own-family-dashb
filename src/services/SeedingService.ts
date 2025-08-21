import { DatabaseService } from './DatabaseService';

export class SeedingService {
  private dbService: DatabaseService;

  constructor() {
    this.dbService = new DatabaseService();
  }

  async seed() {
    try {
      await this.dbService.createUser({name: 'John Doe', role: 'Parent', email: 'john@example.com', passwordHash: 'hashedpassword'});
      // More seeding logic...
    } catch (error) {
      console.error('Seeding error', error);
      throw error;
    }
  }
}