-- Database schema for Asset, Expense & Reminder Tracking System

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  preferences JSONB,
  enabled_modules JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE vehicles (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  acquisition_cost NUMERIC(12, 2),
  purchase_date DATE,
  loan_details JSONB,
  insurance_details JSONB,
  service_history JSONB,
  traffic_fines JSONB,
  kilometers_driven INTEGER,
  fuel_expenses JSONB,
  emergency_numbers JSONB,
  compliance_dates JSONB,
  driver_details JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE appliances (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  acquisition_cost NUMERIC(12, 2),
  acquisition_date DATE,
  vendor VARCHAR(255),
  purchase_mode VARCHAR(100),
  warranty_period INTERVAL,
  invoice_url VARCHAR(512),
  service_schedule JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE bills (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  description VARCHAR(255),
  due_date DATE,
  amount NUMERIC(12, 2),
  reminder_preferences JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  event_type VARCHAR(100),
  due_date DATE,
  reminder_frequency INTERVAL,
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
