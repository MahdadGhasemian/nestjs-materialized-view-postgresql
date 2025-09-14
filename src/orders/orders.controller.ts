import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { Order } from '../entities/order.entity';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { GetOrderDto } from './dto/get-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';

@Controller('orders')
@ApiTags('Orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOkResponse({
    type: GetOrderDto,
  })
  async create(@Body() createOrderDto: CreateOrderDto): Promise<Order> {
    return this.ordersService.create(createOrderDto);
  }

  @Get()
  @ApiOkResponse({
    type: [GetOrderDto],
  })
  async findAll(): Promise<Order[]> {
    return this.ordersService.findAll();
  }
}
