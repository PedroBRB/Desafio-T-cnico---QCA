import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Stock } from '../entities/stock.entity';
import { StockMovement, MovementType } from '../entities/stock-movement.entity';
import { CreateStockMovementDto } from '../dto/stock-movement.dto';

@Injectable()
export class StockService {
  constructor(
    @InjectRepository(Stock)
    private stockRepository: Repository<Stock>,
    @InjectRepository(StockMovement)
    private movementRepository: Repository<StockMovement>,
    private dataSource: DataSource,
  ) {}

  async findAll(): Promise<Stock[]> {
    return await this.stockRepository.find({
      relations: ['product', 'product.category'],
    });
  }

  async findByProduct(productId: string): Promise<Stock> {
    const stock = await this.stockRepository.findOne({
      // PONTO 1 CORRIGIDO: Sintaxe de busca aninhada
      where: {
        product: {
          id: productId,
        },
      },
      relations: ['product', 'movements'],
    });

    if (!stock) {
      throw new NotFoundException('Estoque não encontrado para este produto');
    }

    return stock;
  }

  async createMovement(
    createMovementDto: CreateStockMovementDto,
  ): Promise<StockMovement> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const stock = await this.stockRepository.findOne({
        // PONTO 1 CORRIGIDO: Sintaxe de busca aninhada
        where: {
          product: {
            id: createMovementDto.productId,
          },
        },
      });

      if (!stock) {
        throw new NotFoundException('Estoque não encontrado para este produto');
      }

      // Calcular nova quantidade
      let newQuantity = stock.quantity;
      if (createMovementDto.type === MovementType.IN) {
        newQuantity += createMovementDto.quantity;
      } else {
        newQuantity -= createMovementDto.quantity;

        // Não permitir estoque negativo
        if (newQuantity < 0) {
          throw new BadRequestException(
            'Operação resultaria em estoque negativo',
          );
        }
      }

      // Criar movimento
      const movement = this.movementRepository.create({
        // PONTO 2 CORRIGIDO: Atribuir o objeto 'stock' em vez de 'stockId'
        stock: stock,
        type: createMovementDto.type,
        quantity: createMovementDto.quantity,
        reason: createMovementDto.reason,
        reference: createMovementDto.reference,
      });
      const savedMovement = await queryRunner.manager.save(movement);

      // Atualizar estoque
      stock.quantity = newQuantity;
      await queryRunner.manager.save(stock);

      await queryRunner.commitTransaction();
      return savedMovement;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async getMovements(productId?: string): Promise<StockMovement[]> {
    const query = this.movementRepository
      .createQueryBuilder('movement')
      .leftJoinAndSelect('movement.stock', 'stock')
      .leftJoinAndSelect('stock.product', 'product')
      .orderBy('movement.createdAt', 'DESC');

    if (productId) {
      // PONTO 3 CORRIGIDO: Filtrar usando o alias 'product.id'
      query.where('product.id = :productId', { productId });
    }

    return await query.getMany();
  }
}
