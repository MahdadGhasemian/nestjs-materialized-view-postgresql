import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'numeric' })
  total_price: number;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;
}
