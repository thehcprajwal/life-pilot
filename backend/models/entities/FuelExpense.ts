import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm'
import { Vehicle } from './Vehicle'

@Entity('fuel_expenses')
export class FuelExpense {
  @PrimaryGeneratedColumn()
  id!: number

  @Column('int')
  vehicle_id!: number

  @Column({ type: 'date' })
  expense_date!: string

  @Column('numeric', { precision: 10, scale: 2 })
  quantity_liters!: number

  @Column('numeric', { precision: 10, scale: 2 })
  price_per_liter!: number

  @Column('numeric', { precision: 10, scale: 2 })
  total_amount!: number

  @Column('int', { nullable: true })
  odometer_reading?: number

  @Column({ nullable: true })
  fuel_station?: string

  @Column({ type: 'text', nullable: true })
  notes?: string

  @Column('int', { nullable: true })
  user_id?: number

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date
}
