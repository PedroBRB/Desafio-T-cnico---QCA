import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsNumber,
  IsUUID,
  MaxLength,
  IsPositive, // Ponto 5: Importação adicionada
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  sku: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name: string;

  @IsString()
  @IsOptional()
  @MaxLength(1000)
  description?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive() // Ponto 3: Validação de preço positivo adicionada
  price: number;

  @IsUUID() // Ponto 1: Corrigido de @IsIUUID para @IsUUID
  @IsNotEmpty() // Ponto 2: Validação de campo não vazio adicionada
  categoryId: string;
}
