import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsOptional,
  IsNumber,
  IsPositive,
  Min,
  Max,
} from 'class-validator';

export class UpdateProductDto {
  @ApiPropertyOptional({
    description: 'Product title',
    example: 'Wireless Mouse Pro',
    minLength: 1,
    maxLength: 255,
  })
  @IsString()
  @IsOptional()
  title?: string;

  @ApiPropertyOptional({
    description: 'Product description',
    example: 'Premium ergonomic wireless mouse with 2.4GHz connectivity',
    minLength: 1,
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    description: 'Product price',
    example: 39.99,
    minimum: 0,
    maximum: 999999.99,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Min(0)
  @Max(999999.99)
  @IsOptional()
  price?: number;

  @ApiPropertyOptional({
    description: 'Product stock quantity',
    example: 150,
    minimum: 0,
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  stock?: number;
}

