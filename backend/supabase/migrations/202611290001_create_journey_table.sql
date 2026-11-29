-- ==========================================
-- JOURNEY TABLE
-- Stores the milestones displayed on the
-- public portfolio.
-- ==========================================

CREATE TABLE IF NOT EXISTS public.journey (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    period VARCHAR(100) NOT NULL
        CHECK (char_length(trim(period)) BETWEEN 1 AND 100),

    title VARCHAR(200) NOT NULL
        CHECK (char_length(trim(title)) BETWEEN 1 AND 200),

    description TEXT NOT NULL
        CHECK (char_length(trim(description)) BETWEEN 1 AND 2000),

    display_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ==========================================
-- ROW LEVEL SECURITY
-- Public visitors can read Journey entries.
-- Admin writes use the backend service role.
-- ==========================================

ALTER TABLE public.journey ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "journey_public_read"
ON public.journey;

CREATE POLICY "journey_public_read"
ON public.journey
FOR SELECT
TO anon, authenticated
USING (true);

-- ==========================================
-- AUTOMATIC UPDATED_AT TIMESTAMP
-- ==========================================

CREATE OR REPLACE FUNCTION public.set_journey_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS journey_updated_at
ON public.journey;

CREATE TRIGGER journey_updated_at
BEFORE UPDATE ON public.journey
FOR EACH ROW
EXECUTE FUNCTION public.set_journey_updated_at();
