import { Pool } from 'pg';
import { User } from '../models/User';
import { DatabaseError } from '../errors/DatabaseError';

export class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async getUserById(userId: number): Promise<User | null> {
    try {
      const res = await this.pool.query('SELECT * FROM Users WHERE UserID = $1', [userId]);
      if (res.rows.length === 0) return null;
      return res.rows[0];
    } catch (err) {
      throw new DatabaseError('Error fetching user by ID', err);
    }
  }

  async createUser(user: User): Promise<User> {
    try {
      const res = await this.pool.query(
        'INSERT INTO Users (Name, Role, Email, PasswordHash) VALUES ($1, $2, $3, $4) RETURNING *',
        [user.name, user.role, user.email, user.passwordHash]
      );
      return res.rows[0];
    } catch (err) {
      throw new DatabaseError('Error creating user', err);
    }
  }

  // Additional CRUD operations can be added here with proper error handling
}
