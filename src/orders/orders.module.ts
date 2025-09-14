import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DailyRevenue } from 'src/entities/daily-revenue.entity';
import { Order } from 'src/entities/order.entity';
import { OrdersService } from './orders.service';
import { RevenueService } from './revenue.service';
import { OrdersController } from './orders.controller';
import { DailyRevenueController } from './daily-revenue.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Order, DailyRevenue])],
  providers: [OrdersService, RevenueService],
  controllers: [OrdersController, DailyRevenueController],
})
export class OrdersModule {}
