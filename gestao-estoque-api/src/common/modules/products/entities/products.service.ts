import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Product } from '../entities/product.entity';
import { Stock } from '../../stock/entities/stock.entity';
import { CreateProductDto } from '../../products/dto/create-product.dto';
import { UpdateProductDto } from '../dto/update-product.dto';
import { CategoriesService } from '../../categories/entities/categories.service';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
    @InjectRepository(Stock)
    private stockRepository: Repository<Stock>,
    private categoriesService: CategoriesService,
    private dataSource: DataSource,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Verificar se SKU já existe
      const existingSku = await this.productRepository.findOne({
        where: { sku: createProductDto.sku },
      });

      if (existingSku) {
        throw new ConflictException('SKU já existe');
      }

      // Verificar se categoria existe
      await this.categoriesService.findOne(createProductDto.categoryId);

      // Criar produto
      const product = this.productRepository.create(createProductDto);
      const savedProduct = await queryRunner.manager.save(product);

      // Criar estoque automaticamente
      const stock = this.stockRepository.create({
        product: savedProduct,
        quantity: 0,
        minimumStock: 0,
      });
      await queryRunner.manager.save(stock);

      await queryRunner.commitTransaction();
      return savedProduct;
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async findAll(): Promise<Product[]> {
    return await this.productRepository.find({
      relations: ['category', 'stock'],
    });
  }

  async findOne(id: string): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['category', 'stock'],
    });

    if (!product) {
      throw new NotFoundException('Produto não encontrado');
    }

    return product;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.findOne(id);

    if (updateProductDto.sku) {
      const existingSku = await this.productRepository.findOne({
        where: { sku: updateProductDto.sku },
      });

      if (existingSku && existingSku.id !== id) {
        throw new ConflictException('SKU já existe');
      }
    }

    if (updateProductDto.categoryId) {
      await this.categoriesService.findOne(updateProductDto.categoryId);
    }

    Object.assign(product, updateProductDto);
    return await this.productRepository.save(product);
  }

  async remove(id: string): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const product = await this.findOne(id);

      // Remover estoque primeiro (cascade deve fazer isso, mas vamos garantir)
      await queryRunner.manager.delete(Stock, { productId: id });

      // Remover produto
      await queryRunner.manager.delete(Product, id);

      await queryRunner.commitTransaction();
    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }
}
