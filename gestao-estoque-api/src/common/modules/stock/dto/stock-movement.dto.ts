import { MovementType } from '../entities/stock-movement.entity';
import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Min,
} from 'class-validator'; // Ponto 1: Importações adicionadas

export class CreateStockMovementDto {
  @IsUUID() // Ponto 2: Corrigido
  productId: string;

  @IsEnum(MovementType)
  type: MovementType;

  @IsNumber()
  @Min(1) // Ponto 5: Agora funciona pois foi importado
  quantity: number;

  @IsString() // Ponto 3: Corrigido
  @IsOptional() // Ponto 4: Corrigido
  reason: string;

  @IsString() // Ponto 3: Corrigido
  @IsOptional() // Ponto 4: Corrigido
  reference: string;
}
