import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Logger,
} from '@nestjs/common';
import { StockService } from './stock.service';
import { CreateStockMovementDto } from '../dto/stock-movement.dto';

@Controller('stock')
export class StockController {
  private readonly logger = new Logger(StockController.name);

  constructor(private readonly stockService: StockService) {}

  @Get()
  async findAll() {
    return await this.stockService.findAll();
  }

  @Get('product/:productId')
  async findByProduct(@Param('productId') productId: string) {
    return await this.stockService.findByProduct(productId);
  }

  @Post('movements')
  async createMovement(@Body() createMovementDto: CreateStockMovementDto) {
    this.logger.log(
      `Registrando movimentação de estoque - Tipo: ${createMovementDto.type}, Produto: ${createMovementDto.productId}`,
    );
    const movement = await this.stockService.createMovement(createMovementDto);
    this.logger.log(`Movimentação registrada com ID: ${movement.id}`);
    return movement;
  }

  @Get('movements')
  async getMovements(@Query('productId') productId?: string) {
    return await this.stockService.getMovements(productId);
  }
}
