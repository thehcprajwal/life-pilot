import { DataSource } from 'typeorm';
import { User } from './models/entities/User';
import { Vehicle } from './models/entities/Vehicle';
import { Bill } from './models/entities/Bill';
import { Notification } from './models/entities/Notification';
import { Driver } from './models/entities/Driver';
import { Doctor } from './models/entities/Doctor';
import { Hospital } from './models/entities/Hospital';
import { MedicalAppointment } from './models/entities/MedicalAppointment';
import { HealthInsurance } from './models/entities/HealthInsurance';
import { TermInsurance } from './models/entities/TermInsurance';
import { Helpline } from './models/entities/Helpline';
import { FuelExpense } from './models/entities/FuelExpense';
import { MaintenanceExpense } from './models/entities/MaintenanceExpense';
import { VehicleInsurance } from './models/entities/VehicleInsurance';

declare const process: {
  env: {
    DB_HOST: string;
    DB_PORT: string;
    DB_USERNAME: string;
    DB_PASSWORD: string;
    DB_NAME: string;
  };
};

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'mvpdb',
  synchronize: true, // Note: In production, you might want to set this to false and use migrations
  logging: false,
  ssl: process.env.DB_HOST && process.env.DB_HOST.includes('supabase') ? { rejectUnauthorized: false } : false,
  entities: [User, Vehicle, Bill, Notification, Driver, Doctor, Hospital, MedicalAppointment, HealthInsurance, TermInsurance, Helpline, FuelExpense, MaintenanceExpense, VehicleInsurance],
  migrations: ['models/migrations/*.ts'],
  subscribers: [],
});
