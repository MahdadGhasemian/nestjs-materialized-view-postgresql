import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('daily_revenue')
export class DailyRevenue {
  @PrimaryColumn({ type: 'date', name: 'order_date' })
  order_date: string;

  @Column({ type: 'numeric', name: 'total_revenue' })
  total_revenue: number;
}
