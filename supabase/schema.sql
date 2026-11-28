-- ==============================================================================
-- PROJECT INDIRA - DATABASE SCHEMA
-- Run this script in Supabase SQL Editor
-- ==============================================================================

-- 1. Create 'assessments' table
CREATE TABLE IF NOT EXISTS public.assessments (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    candidate_name TEXT NOT NULL,
    assessment_id TEXT NOT NULL,
    score INTEGER NOT NULL,
    correct_count INTEGER NOT NULL,
    incorrect_count INTEGER NOT NULL,
    unanswered_count INTEGER NOT NULL,
    total_questions INTEGER NOT NULL,
    time_taken_seconds INTEGER NOT NULL,
    submitted_at TIMESTAMPTZ DEFAULT NOW(),
    category_breakdown JSONB,
    client_metadata JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create 'responses' table (Detailed per-question data)
CREATE TABLE IF NOT EXISTS public.responses (
    id BIGSERIAL PRIMARY KEY,
    assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE,
    question_id INTEGER NOT NULL,
    selected_option INTEGER, -- NULL if unanswered
    is_correct BOOLEAN NOT NULL,
    category TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable Row Level Security (RLS)
-- This prevents unauthorized reading/deleting of data from client
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.responses ENABLE ROW LEVEL SECURITY;

-- 4. RLS Policies
-- Allow anyone (anon role) to INSERT a new assessment
DROP POLICY IF EXISTS "Allow public insert on assessments" ON public.assessments;
CREATE POLICY "Allow public insert on assessments"
    ON public.assessments FOR INSERT
    TO anon
    WITH CHECK (true);

-- Allow anyone (anon role) to INSERT responses linked to an assessment
DROP POLICY IF EXISTS "Allow public insert on responses" ON public.responses;
CREATE POLICY "Allow public insert on responses"
    ON public.responses FOR INSERT
    TO anon
    WITH CHECK (true);

-- NOTE: We are intentionally NOT creating SELECT policies for 'anon' role.
-- This means the frontend website can only WRITE data, but cannot READ it back.
-- Only you (via Supabase Dashboard or Service Role Key) can read the results.

-- 5. Create Indexes for faster queries (for dashboard usage later)
CREATE INDEX IF NOT EXISTS idx_assessments_candidate ON public.assessments(candidate_name);
CREATE INDEX IF NOT EXISTS idx_assessments_submitted ON public.assessments(submitted_at);
CREATE INDEX IF NOT EXISTS idx_responses_assessment ON public.responses(assessment_id);