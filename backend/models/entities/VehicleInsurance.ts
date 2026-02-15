import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm'

@Entity('vehicle_insurance')
export class VehicleInsurance {
  @PrimaryGeneratedColumn()
  id!: number

  @Column('int')
  vehicle_id!: number

  @Column()
  policy_number!: string

  @Column()
  insurance_provider!: string

  @Column()
  insurance_type!: string

  @Column('numeric', { precision: 10, scale: 2 })
  premium_amount!: number

  @Column({ type: 'date' })
  start_date!: string

  @Column({ type: 'date' })
  renewal_date!: string

  @Column({ nullable: true })
  coverage_type?: string

  @Column({ type: 'text', nullable: true })
  claim_history?: string

  @Column({ type: 'text', nullable: true })
  notes?: string

  @Column('int', { nullable: true })
  user_id?: number

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date
}
