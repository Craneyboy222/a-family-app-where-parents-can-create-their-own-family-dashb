import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { User } from './User';

@Entity()
export class Notification {
  @PrimaryGeneratedColumn()
  notificationId: number;

  @Column({ length: 255 })
  message: string;

  @Column('boolean')
  isRead: boolean;

  @ManyToMany(() => User, user => user.notifications)
  users: User[];
}