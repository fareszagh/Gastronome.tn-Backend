import {
  IsString,
  IsNumber,
  IsOptional,
  IsUUID,
  IsInt,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  price: number;

  @IsString()
  unit: string;

  @IsInt()
  stockQuantity: number;

  @IsUUID()
  supplierId: string;

  @IsUUID()
  categoryId: string;
}