import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('bills')
export class Bill {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column({ length: 255, nullable: true })
  description?: string;

  @Column({ type: 'date', nullable: true })
  due_date?: string;

  @Column('numeric', { precision: 12, scale: 2, nullable: true })
  amount?: number;

  @Column('jsonb', { nullable: true })
  reminder_preferences?: object;

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
