import schedule from 'node-schedule';
import { exec } from 'child_process';

const BACKUP_PATH = '/backups';

export const backupService = {
  scheduleBackup: () => {
    schedule.scheduleJob('0 0 * * *', () => {  // Daily at midnight
      exec(`pg_dump -Fc --file=${BACKUP_PATH}/backup.dump dbname`, (error, stdout, stderr) => {
        if (error) {
          console.error('Backup error:', stderr);
        } else {
          console.log('Backup successful:', stdout);
        }
      });
    });
  }
};