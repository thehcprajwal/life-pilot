import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('term_insurance')
export class TermInsurance {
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

  @Column('numeric', { precision: 12, scale: 2, nullable: true })
  sum_assured?: number;

  @Column('numeric', { precision: 10, scale: 2, nullable: true })
  premium_amount?: number;

  @Column({ default: 'monthly' })
  premium_frequency!: 'monthly' | 'quarterly' | 'semi-annual' | 'annual';

  @Column('boolean', { default: false })
  auto_debit_enabled?: boolean;

  @Column({ type: 'date' })
  start_date!: string;

  @Column({ type: 'date' })
  maturity_date!: string;

  @Column({ type: 'date', nullable: true })
  premium_due_date?: string;

  @Column('int', { nullable: true })
  term_years?: number;

  @Column('jsonb', { nullable: true })
  beneficiaries?: Array<{
    name: string;
    relation: string;
    percentage: number;
    contact?: string;
  }>;

  @Column('jsonb', { nullable: true })
  claims?: {
    claim_id?: string;
    status?: 'pending' | 'approved' | 'rejected' | 'paid';
    amount?: number;
    claim_date?: string;
  };

  @Column({ nullable: true })
  provider_contact?: string;

  @Column({ nullable: true })
  policy_manager_contact?: string;

  @Column('jsonb', { nullable: true })
  reminder_preferences?: {
    enabled?: boolean;
    maturity_reminder_days?: number;
    premium_reminder_days?: number;
  };

  @Column({ default: 'active' })
  status!: 'active' | 'expired' | 'matured' | 'inactive';

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
