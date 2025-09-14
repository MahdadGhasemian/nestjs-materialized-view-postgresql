import { Controller, Get, Post } from '@nestjs/common';
import { RevenueService } from './revenue.service';
import { GetRevenueDto } from './dto/get-revenue.dto';
import { ApiOkResponse } from '@nestjs/swagger';

@Controller('daily-revenue')
export class DailyRevenueController {
  constructor(private readonly revenueService: RevenueService) {}

  @Get()
  @ApiOkResponse({
    type: [GetRevenueDto],
  })
  async getAll() {
    return this.revenueService.getAll();
  }

  @Post('refresh')
  async refresh() {
    await this.revenueService.refresh();
    return { message: 'Materialized view refreshed' };
  }
}
