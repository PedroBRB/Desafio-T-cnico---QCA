import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Product } from '../../products/entities/product.entity'; // Erro 2 corrigido: Importação adicionada
import { StockMovement } from './stock-movement.entity'; // Erro 5 corrigido: Importação adicionada

@Entity('stocks')
export class Stock {
  @PrimaryGeneratedColumn('uuid') // Erro 1 corrigido: Typo 'Colum' para 'Column'
  id: string;

  @OneToOne(() => Product, (product) => product.stock)
  @JoinColumn() // Erro 3 corrigido: @JoinColumn adicionado
  product: Product;

  // Erro 4 corrigido: A linha @Column() productId: string; foi removida

  @Column({ default: 0 })
  quantity: number;

  @Column({ default: 0 })
  minimumStock: number;

  @OneToMany(() => StockMovement, (movement) => movement.stock)
  movements: StockMovement[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
