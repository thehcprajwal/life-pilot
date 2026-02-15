import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('notifications')
export class Notification {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  user_id!: number;

  @Column({ length: 100 })
  event_type!: string;

  @Column({ type: 'date' })
  due_date!: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  reminder_frequency!: string;

  @Column({ length: 50 })
  status!: string;

  @CreateDateColumn({ type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updated_at!: Date;
}
