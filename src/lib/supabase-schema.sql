-- Supabase Database Schema for Slottie
-- Run this SQL in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Clinics table
CREATE TABLE clinics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  plan TEXT NOT NULL CHECK (plan IN ('starter', 'pro', 'commission')),
  api_key TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Appointments table
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  time TIMESTAMP WITH TIME ZONE NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('booked', 'canceled', 'open')),
  price DECIMAL(10, 2) NOT NULL,
  discount DECIMAL(5, 2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Customers table
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  location_lat DECIMAL(10, 8),
  location_lng DECIMAL(11, 8),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Rules table
CREATE TABLE rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  time_threshold INTEGER NOT NULL, -- in hours
  discount_percent DECIMAL(5, 2) NOT NULL,
  channels TEXT[] NOT NULL,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Analytics table
CREATE TABLE analytics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_id UUID NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  filled_slots INTEGER NOT NULL DEFAULT 0,
  revenue_recovered DECIMAL(10, 2) NOT NULL DEFAULT 0,
  conversion_rate DECIMAL(5, 2) NOT NULL DEFAULT 0,
  date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(clinic_id, date)
);

-- Messages table
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID NOT NULL REFERENCES appointments(id) ON DELETE CASCADE,
  customer_id UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  channel TEXT NOT NULL CHECK (channel IN ('sms', 'email', 'push')),
  message_text TEXT NOT NULL,
  sent_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_appointments_clinic_id ON appointments(clinic_id);
CREATE INDEX idx_appointments_status ON appointments(status);
CREATE INDEX idx_appointments_time ON appointments(time);
CREATE INDEX idx_customers_clinic_id ON customers(clinic_id);
CREATE INDEX idx_rules_clinic_id ON rules(clinic_id);
CREATE INDEX idx_analytics_clinic_id ON analytics(clinic_id);
CREATE INDEX idx_analytics_date ON analytics(date);
CREATE INDEX idx_messages_appointment_id ON messages(appointment_id);

-- Enable Row Level Security (RLS)
ALTER TABLE clinics ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create RLS policies (users can only access their own clinic's data)
CREATE POLICY "Clinics can view their own data" ON clinics
  FOR SELECT USING (auth.uid()::text = id::text);

CREATE POLICY "Appointments belong to clinic" ON appointments
  FOR ALL USING (clinic_id IN (SELECT id FROM clinics WHERE auth.uid()::text = id::text));

CREATE POLICY "Customers belong to clinic" ON customers
  FOR ALL USING (clinic_id IN (SELECT id FROM clinics WHERE auth.uid()::text = id::text));

CREATE POLICY "Rules belong to clinic" ON rules
  FOR ALL USING (clinic_id IN (SELECT id FROM clinics WHERE auth.uid()::text = id::text));

CREATE POLICY "Analytics belong to clinic" ON analytics
  FOR ALL USING (clinic_id IN (SELECT id FROM clinics WHERE auth.uid()::text = id::text));

CREATE POLICY "Messages belong to clinic" ON messages
  FOR ALL USING (appointment_id IN (
    SELECT id FROM appointments WHERE clinic_id IN (
      SELECT id FROM clinics WHERE auth.uid()::text = id::text
    )
  ));
