import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsArray, IsNumber, IsOptional, IsString } from 'class-validator';
import { IsNotEmpty } from 'class-validator';

export class PaginationResponse<T> {
  @ApiProperty({ description: 'Items' })
  @IsArray()
  @IsNotEmpty()
  items: T[];

  @ApiProperty({ description: 'Total items' })
  @IsNumber()
  @IsNotEmpty()
  totalItems: number;

  @ApiProperty({ description: 'Total pages' })
  @IsNumber()
  @IsNotEmpty()
  totalPages: number;

  @ApiProperty({ description: 'Page' })
  @IsNumber()
  @IsNotEmpty()
  page: number;
}

export class PaginationOptionsDto {
  @ApiProperty({ description: 'Page number', required: false, default: 1 })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value) ?? 1)
  page?: number = 1;

  @ApiProperty({ description: 'Page size', required: false, default: 10 })
  @IsOptional()
  @IsNumber()
  @Transform(({ value }) => Number(value) ?? 10)
  size?: number = 10;

  @ApiProperty({
    description: 'Sort',
    required: false,
    default: 'createdAt-DESC',
  })
  @IsOptional()
  @IsString()
  // @Transform(({ value }) => value ?? 'createdAt-DESC')
  sort?: string = 'createdAt-DESC';
}
