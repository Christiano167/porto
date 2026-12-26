-- Migration: Create materi table
-- Run this via Supabase SQL Editor or supabase db reset

CREATE TABLE IF NOT EXISTS materi (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id),
  mata_kuliah_id UUID NOT NULL REFERENCES mata_kuliah(id),
  nama_file TEXT NOT NULL,
  path_storage TEXT NOT NULL,
  tipe_file TEXT,
  ukuran BIGINT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE materi ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only SELECT their own materi
CREATE POLICY "Users can view own materi"
  ON materi FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Policy: Users can INSERT their own materi
CREATE POLICY "Users can insert own materi"
  ON materi FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Policy: Users can DELETE their own materi
CREATE POLICY "Users can delete own materi"
  ON materi FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);