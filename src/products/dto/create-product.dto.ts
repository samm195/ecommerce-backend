import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsInt,
  Min,
} from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({
    example: 'Laptop HP',
    description: 'Name of the product',
  })
  @IsString()
  @IsNotEmpty()
  name!: string;

  @ApiProperty({
    example: 'HP laptop with 16GB RAM and 512GB SSD',
    description: 'Description of the product',
  })
  @IsString()
  @IsNotEmpty()
  description!: string;

  @ApiProperty({
    example: 2500,
    description: 'Price of the product',
    minimum: 0,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price!: number;

  @ApiProperty({
    example: 10,
    description: 'Available quantity in stock',
    minimum: 0,
  })
  @IsInt()
  @Min(0)
  stock!: number;

  @ApiProperty({
    example: 'Electronics',
    description: 'Product category',
  })
  @IsString()
  @IsNotEmpty()
  category!: string;
}
