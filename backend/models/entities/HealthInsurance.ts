import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('health_insurance')
export class HealthInsurance {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column()
  policy_number!: string;

  @Column()
  provider!: string;

  @Column()
  plan_name!: string;

  @Column({ nullable: true })
  coverage_type?: string; // Individual, Family, Group

  @Column('numeric', { precision: 12, scale: 2, nullable: true })
  sum_insured?: number;

  @Column('numeric', { precision: 12, scale: 2, nullable: true })
  deductible?: number;

  @Column('int', { nullable: true })
  co_pay_percentage?: number;

  @Column({ type: 'date' })
  start_date!: string;

  @Column({ type: 'date' })
  renewal_date!: string;

  @Column({ type: 'date', nullable: true })
  premium_due_date?: string;

  @Column('numeric', { precision: 10, scale: 2, nullable: true })
  annual_premium?: number;

  @Column('jsonb', { nullable: true })
  members?: Array<{
    name: string;
    relation: string;
    age: number;
    covered: boolean;
  }>;

  @Column('jsonb', { nullable: true })
  claims?: Array<{
    claim_id: string;
    date: string;
    amount: number;
    status: 'pending' | 'approved' | 'rejected';
    type: string;
  }>;

  @Column({ nullable: true })
  provider_contact?: string;

  @Column({ nullable: true })
  claim_helpline?: string;

  @Column('jsonb', { nullable: true })
  reminder_preferences?: {
    enabled?: boolean;
    renewal_reminder_days?: number;
    premium_reminder_days?: number;
  };

  @Column({ default: 'active' })
  status!: 'active' | 'expired' | 'inactive';

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
