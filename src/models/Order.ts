import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  orderId: number;

  @ManyToOne(() => User, user => user.orders)
  user: User;

  @OneToMany(() => Product, product => product.order)
  products: Product[];

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount: number;

  @Column('date')
  orderDate: Date;
}