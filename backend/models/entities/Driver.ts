import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('drivers')
export class Driver {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column()
  name!: string;

  @Column()
  dl_number!: string;

  @Column({ type: 'date' })
  date_of_birth!: string;

  @Column({ type: 'date' })
  license_issue_date!: string;

  @Column({ type: 'date' })
  license_valid_till!: string;

  @Column('jsonb', { nullable: true })
  reminder_preferences?: {
    enabled?: boolean;
    frequency?: string;
    reminder_type?: 'email' | 'sms' | 'push';
    days_before?: number;
  };

  @Column({ nullable: true })
  contact_number?: string;

  @Column({ nullable: true })
  email?: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
