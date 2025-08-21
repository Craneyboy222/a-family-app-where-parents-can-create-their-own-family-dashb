import { Client } from 'pg';
import { migrationScripts } from '../lib/migrations';

export class MigrationService {
  private client: Client;

  constructor() {
    this.client = new Client();
  }

  async migrate() {
    await this.client.connect();
    try {
      for (const script of migrationScripts) {
        await this.client.query(script);
      }
    } catch (error) {
      console.error('Migration error', error);
      throw error;
    } finally {
      await this.client.end();
    }
  }
}