import { exec } from 'child_process';

export class BackupService {
  async backup() {
    const command = 'pg_dump -U user -h localhost mydatabase > backup.sql';
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error', error);
        throw error;
      }
      console.log('Backup completed', stdout);
    });
  }
}