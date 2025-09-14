import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsDateString, IsNumber } from 'class-validator';

export class GetRevenueDto {
  @ApiProperty({
    type: Date,
    required: true,
  })
  @IsDateString()
  @Expose()
  order_date: Date;

  @ApiProperty({
    example: 49,
    required: true,
  })
  @IsNumber()
  @Expose()
  total_revenue: number;
}
