import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsDateString, IsNumber, IsOptional } from 'class-validator';

export class GetOrderDto {
  @ApiProperty({
    example: '1',
    required: true,
  })
  @IsNumber()
  @Expose()
  id: number;

  @ApiProperty({
    example: 49,
    required: true,
  })
  @IsNumber()
  @Expose()
  total_price: number;

  @ApiProperty({
    type: Date,
    required: true,
  })
  @IsDateString()
  @Expose()
  created_at: Date;
}
