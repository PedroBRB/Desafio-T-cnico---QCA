import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToOne, // Ponto 2: Adicionado
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Category } from '../../categories/entities/category.entity'; // Ponto 1: Adicionado
import { Stock } from '../../stock/entities/stock.entity'; // Ponto 1: Adicionado

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  sku: string;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @ManyToOne(() => Category, (category) => category.products, {
    nullable: false,
  })
  category: Category;

  // Ponto 3: A coluna manual 'categoryId' foi removida daqui.

  @OneToOne(() => Stock, (stock) => stock.product, { cascade: true })
  stock: Stock;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
