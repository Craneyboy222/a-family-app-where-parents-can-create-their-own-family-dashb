import { Pool } from 'pg';
import { Notification } from '../models/Notification';
import { DatabaseError } from '../errors/DatabaseError';

export class NotificationRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getNotificationsByUserId(userId: number): Promise<Notification[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Notifications WHERE UserID = $1', [userId]);
      return res.rows;
    } catch (err) {
      throw new DatabaseError('Error fetching notifications by user ID', err);
    }
  }

  async createNotification(notification: Notification): Promise<Notification> {
    try {
      const res = await this.pool.query(
        'INSERT INTO Notifications (UserID, Message, IsRead) VALUES ($1, $2, $3) RETURNING *',
        [notification.userId, notification.message, notification.isRead]
      );
      return res.rows[0];
    } catch (err) {
      throw new DatabaseError('Error creating notification', err);
    }
  }

  // Additional methods for notification handling
}
