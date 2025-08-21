import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  logId: number;

  @Column('text')
  action: string;

  @Column('timestamp')
  timestamp: Date;

  @Column({ length: 100 })
  performedBy: string;
}