/* Backup configuration */
export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly'
  retentionPeriod: '30d', // Retain backups for 30 days
  storage: {
    provider: 'aws',
    bucket: 'family-app-backups',
    region: 'us-east-1'
  },
  encryption: {
    enabled: true,
    algorithm: 'AES-256',
    key: process.env.BACKUP_ENCRYPTION_KEY
  }
};