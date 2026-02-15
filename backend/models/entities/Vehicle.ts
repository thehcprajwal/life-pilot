import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('vehicles')
export class Vehicle {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column('numeric', { precision: 12, scale: 2, nullable: true })
  acquisition_cost?: number;

  @Column({ type: 'date', nullable: true })
  purchase_date?: string;

  @Column('jsonb', { nullable: true })
  loan_details?: object;

  @Column('jsonb', { nullable: true })
  insurance_details?: object;

  @Column('jsonb', { nullable: true })
  service_history?: object;

  @Column('jsonb', { nullable: true })
  traffic_fines?: object;

  @Column('int', { nullable: true })
  kilometers_driven?: number;

  @Column('jsonb', { nullable: true })
  fuel_expenses?: object;

  @Column('jsonb', { nullable: true })
  emergency_numbers?: object;

  @Column('jsonb', { nullable: true })
  compliance_dates?: object;

  @Column('jsonb', { nullable: true })
  driver_details?: object;

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
