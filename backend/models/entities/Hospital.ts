import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('hospitals')
export class Hospital {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column()
  name!: string;

  @Column()
  type!: string; // General, Specialty, Multi-specialty

  @Column({ nullable: true })
  accreditation?: string;

  @Column({ nullable: true })
  phone?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  website?: string;

  @Column('int', { nullable: true })
  bed_capacity?: number;

  @Column('jsonb', { nullable: true })
  departments?: string[];

  @Column('jsonb', { nullable: true })
  facilities?: string[];

  @Column('boolean', { default: false })
  emergency_24_7?: boolean;

  @Column('numeric', { precision: 3, scale: 1, nullable: true })
  rating?: number;

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
