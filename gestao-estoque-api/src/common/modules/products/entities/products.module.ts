import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { Product } from '../../products/entities/product.entity';
import { Stock } from '../../stock/entities/stock.entity';
import { CategoriesModule } from '../../categories/entities/categories.module';

@Module({
  imports: [TypeOrmModule.forFeature([Product, Stock]), CategoriesModule],
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
