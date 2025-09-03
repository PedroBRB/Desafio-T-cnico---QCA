import { Module } from '@nestjs/common';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriesModule } from './common/modules/categories/entities/categories.module';
import { ProductsModule } from './common/modules/products/entities/products.module';
import { StockModule } from './common/modules/stock/entities/stock.module';

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
        ttl: 60,
        limit: 100,
      },
    ]),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'db.sqlite',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
      logging: true,
    }),
    CategoriesModule,
    ProductsModule,
    StockModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
