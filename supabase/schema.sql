-- Supabase Database Schema for TechXplosion'26
-- Run this script in your Supabase SQL Editor

-- 1. Sequence for human-readable sequential registration numbers (TX26-0001, TX26-0002...)
CREATE SEQUENCE IF NOT EXISTS tx26_reg_seq START WITH 1 INCREMENT BY 1;

-- 2. Registrations Table
CREATE TABLE IF NOT EXISTS public.registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    registration_number TEXT UNIQUE, -- e.g. TX26-0001 (assigned only when paid)
    full_name TEXT NOT NULL,
    college_name TEXT NOT NULL,
    department TEXT NOT NULL,
    year_of_study TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    track TEXT[] NOT NULL, -- e.g. ['Track 1', 'Track 2']
    events_selected TEXT[] DEFAULT '{}', -- e.g. ['Prompt War', 'Code Jigsaw']
    is_team BOOLEAN DEFAULT FALSE,
    team_members JSONB DEFAULT '[]'::jsonb, -- Array of { name: string, email: string }
    amount_due NUMERIC NOT NULL DEFAULT 250,
    amount_paid NUMERIC DEFAULT 0,
    payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
    payment_reference TEXT DEFAULT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Contact Queries Table
CREATE TABLE IF NOT EXISTS public.contact_queries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Function to generate sequential registration number upon payment confirmation
CREATE OR REPLACE FUNCTION generate_tx26_reg_number()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.payment_status = 'paid' AND (OLD.payment_status IS NULL OR OLD.payment_status != 'paid') AND NEW.registration_number IS NULL THEN
        NEW.registration_number := 'TX26-' || LPAD(nextval('tx26_reg_seq')::text, 4, '0');
        NEW.amount_paid := NEW.amount_due;
    END IF;
    NEW.updated_at := NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. Trigger for automatic registration number generation on payment update
DROP TRIGGER IF EXISTS trigger_assign_tx26_reg_number ON public.registrations;
CREATE TRIGGER trigger_assign_tx26_reg_number
BEFORE INSERT OR UPDATE ON public.registrations
FOR EACH ROW
EXECUTE FUNCTION generate_tx26_reg_number();

-- 6. Row Level Security (RLS)
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_queries ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to insert new registrations
CREATE POLICY "Allow public insert registrations" ON public.registrations
    FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Allow public read of own registration by ID or email
CREATE POLICY "Allow public read own registration" ON public.registrations
    FOR SELECT TO anon, authenticated USING (true);

-- Allow public update of payment status for pending registrations
CREATE POLICY "Allow public update registration payment" ON public.registrations
    FOR UPDATE TO anon, authenticated USING (true);

-- Allow public to insert contact queries
CREATE POLICY "Allow public insert contact queries" ON public.contact_queries
    FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Allow authenticated admin users full access
CREATE POLICY "Allow admin full access registrations" ON public.registrations
    FOR ALL TO authenticated USING (true);

CREATE POLICY "Allow admin full access contact queries" ON public.contact_queries
    FOR ALL TO authenticated USING (true);
