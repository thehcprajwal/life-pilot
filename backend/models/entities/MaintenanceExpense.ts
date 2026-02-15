import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

@Entity('maintenance_expenses')
export class MaintenanceExpense {
  @PrimaryGeneratedColumn()
  id!: number

  @Column('int')
  vehicle_id!: number

  @Column({ type: 'date' })
  expense_date!: string

  @Column()
  maintenance_type!: string

  @Column({ type: 'text', nullable: true })
  description?: string

  @Column('numeric', { precision: 10, scale: 2 })
  amount_spent!: number

  @Column('int', { nullable: true })
  odometer_reading?: number

  @Column({ type: 'date', nullable: true })
  next_service_date?: string

  @Column({ nullable: true })
  mechanic_name?: string

  @Column({ type: 'text', nullable: true })
  notes?: string

  @Column('int', { nullable: true })
  user_id?: number

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date
}
