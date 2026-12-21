-- Find My Bus — Supabase PostgreSQL Schema
-- Stores customer enquiries submitted from Request a Demo, Request a Quote, and Contact forms.
-- Security: Row Level Security (RLS) is enabled. Public visitors cannot read, modify, or delete records.
-- All writes and admin reads happen exclusively through the authenticated FastAPI backend using the
-- Supabase service-role key (never exposed to frontend code).

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS public.customer_inquiries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reference_id TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL CHECK (char_length(trim(name)) >= 2 AND char_length(name) <= 150),
    organization TEXT CHECK (organization IS NULL OR char_length(organization) <= 200),
    email TEXT NOT NULL CHECK (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' AND char_length(email) <= 254),
    phone TEXT CHECK (phone IS NULL OR char_length(phone) <= 30),
    inquiry_type TEXT NOT NULL CHECK (inquiry_type IN ('demo', 'quote', 'contact')),
    bus_count INTEGER CHECK (bus_count IS NULL OR (bus_count >= 1 AND bus_count <= 5000)),
    city TEXT CHECK (city IS NULL OR char_length(city) <= 100),
    state TEXT CHECK (state IS NULL OR char_length(state) <= 100),
    organization_type TEXT CHECK (organization_type IS NULL OR char_length(organization_type) <= 100),
    required_services TEXT CHECK (required_services IS NULL OR char_length(required_services) <= 1000),
    message TEXT CHECK (message IS NULL OR char_length(message) <= 3000),
    status TEXT NOT NULL DEFAULT 'New' CHECK (
        status IN (
            'New',
            'Under Review',
            'Contacted',
            'Demo Scheduled',
            'Quotation Sent',
            'Completed',
            'Closed'
        )
    ),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helpful indexes for the private admin inquiry dashboard
CREATE INDEX IF NOT EXISTS idx_customer_inquiries_created_at
    ON public.customer_inquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_customer_inquiries_type
    ON public.customer_inquiries (inquiry_type);

CREATE INDEX IF NOT EXISTS idx_customer_inquiries_status
    ON public.customer_inquiries (status);

-- Enforce Row Level Security
ALTER TABLE public.customer_inquiries ENABLE ROW LEVEL SECURITY;

-- Deny all direct public/anon access.
-- Service-role key used strictly inside FastAPI backend bypasses RLS safely.
DROP POLICY IF EXISTS "Deny public read access" ON public.customer_inquiries;
CREATE POLICY "Deny public read access"
    ON public.customer_inquiries
    FOR SELECT
    TO anon, authenticated
    USING (false);

DROP POLICY IF EXISTS "Deny public insert access" ON public.customer_inquiries;
CREATE POLICY "Deny public insert access"
    ON public.customer_inquiries
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (false);

DROP POLICY IF EXISTS "Deny public update access" ON public.customer_inquiries;
CREATE POLICY "Deny public update access"
    ON public.customer_inquiries
    FOR UPDATE
    TO anon, authenticated
    USING (false);

DROP POLICY IF EXISTS "Deny public delete access" ON public.customer_inquiries;
CREATE POLICY "Deny public delete access"
    ON public.customer_inquiries
    FOR DELETE
    TO anon, authenticated
    USING (false);

COMMENT ON TABLE public.customer_inquiries IS
    'Customer demo requests, quotation requests, and contact enquiries for Find My Bus.';
