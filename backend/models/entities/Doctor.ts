import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('doctors')
export class Doctor {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column()
  name!: string;

  @Column()
  specialization!: string;

  @Column()
  qualification!: string;

  @Column()
  license_number!: string;

  @Column()
  registration_number!: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  clinic_address?: string;

  @Column('int', { nullable: true })
  years_of_experience?: number;

  @Column('numeric', { precision: 3, scale: 1, nullable: true })
  rating?: number;

  @Column('jsonb', { nullable: true })
  working_hours?: {
    monday?: string;
    tuesday?: string;
    wednesday?: string;
    thursday?: string;
    friday?: string;
    saturday?: string;
    sunday?: string;
  };

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
