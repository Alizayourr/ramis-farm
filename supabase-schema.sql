-- Run this in your Supabase SQL editor to set up the bookings table

CREATE TABLE IF NOT EXISTS public.bookings (
  id            uuid        DEFAULT gen_random_uuid() PRIMARY KEY,
  name          text        NOT NULL,
  phone         text        NOT NULL,
  email         text,
  pickup_date   date        NOT NULL,
  pickup_time   text        NOT NULL,
  notes         text,
  items         jsonb       NOT NULL,
  status        text        DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  created_at    timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous INSERT (customers booking)
CREATE POLICY "Allow public insert" ON public.bookings
  FOR INSERT TO anon WITH CHECK (true);

-- Only authenticated users (admin) can SELECT/UPDATE/DELETE
CREATE POLICY "Allow authenticated read" ON public.bookings
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow authenticated update" ON public.bookings
  FOR UPDATE TO authenticated USING (true);

-- Index for common queries
CREATE INDEX IF NOT EXISTS bookings_pickup_date_idx ON public.bookings (pickup_date);
CREATE INDEX IF NOT EXISTS bookings_status_idx ON public.bookings (status);
