-- Migration: Create storage bucket for materi files
-- Run this via Supabase SQL Editor or supabase db reset

-- Create a new storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('materi', 'materi', true)
ON CONFLICT (id) DO NOTHING;

-- RLS on storage bucket is already enabled by default
-- You need to enable select policy for public bucket:
CREATE POLICY "Public access to materi bucket"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'materi');

-- Policy for authenticated users to upload
CREATE POLICY "Authenticated users can upload to materi"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'materi');
