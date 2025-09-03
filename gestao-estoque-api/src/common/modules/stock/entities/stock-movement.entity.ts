import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne, // Ponto 1: Adicionado
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Stock } from './stock.entity';

export enum MovementType {
  IN = 'IN',
  OUT = 'OUT',
}

@Entity('stock_movements')
export class StockMovement {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Stock, (stock) => stock.movements)
  stock: Stock;

  // Ponto 2: A coluna manual 'stockId' foi removida.

  @Column({
    type: 'text',
    enum: MovementType,
  })
  type: MovementType;

  @Column()
  quantity: number;

  @Column({ nullable: true })
  reason: string;

  @Column({ nullable: true })
  reference: string;

  @CreateDateColumn()
  createdAt: Date;
}
