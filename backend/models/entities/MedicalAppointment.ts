import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('medical_appointments')
export class MedicalAppointment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column()
  doctor_id!: number;

  @Column()
  doctor_name!: string;

  @Column({ nullable: true })
  hospital_id?: number;

  @Column({ nullable: true })
  hospital_name?: string;

  @Column({ type: 'date' })
  appointment_date!: string;

  @Column({ type: 'time' })
  appointment_time!: string;

  @Column({ nullable: true })
  reason_for_visit?: string;

  @Column({ nullable: true })
  symptoms?: string;

  @Column({ default: 'scheduled' })
  status!: 'scheduled' | 'completed' | 'cancelled' | 'no-show';

  @Column('numeric', { precision: 10, scale: 2, nullable: true })
  consultation_fee?: number;

  @Column('jsonb', { nullable: true })
  notes?: {
    diagnosis?: string;
    prescription?: string;
    follow_up_date?: string;
  };

  @Column('jsonb', { nullable: true })
  reminder_preferences?: {
    enabled?: boolean;
    frequency?: string;
    reminder_type?: 'email' | 'sms' | 'push';
    days_before?: number;
  };

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
