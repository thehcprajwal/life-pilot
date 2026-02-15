import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('helplines')
export class Helpline {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column()
  category!: string; // Vehicle, Health, Insurance, Emergency, Utility

  @Column()
  name!: string;

  @Column()
  phone_number!: string;

  @Column({ nullable: true })
  provider?: string;

  @Column({ default: '24/7' })
  availability?: string; // 24/7, 9-5, Custom hours

  @Column({ nullable: true })
  website?: string;

  @Column({ nullable: true })
  app_link?: string;

  @Column({ nullable: true })
  notes?: string;

  @Column({ default: false })
  is_favorite?: boolean;

  @Column({ default: 0 })
  priority?: number; // For sorting/pinning

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
