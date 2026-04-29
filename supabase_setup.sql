-- Create a table for videos
CREATE TABLE IF NOT EXISTS videos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  user_id UUID NOT NULL
);

-- Set up Row Level Security (RLS)
ALTER TABLE videos ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all users to read videos
CREATE POLICY "Allow public read access" ON videos
  FOR SELECT USING (true);

-- Create policy to allow authenticated users to insert videos
CREATE POLICY "Allow individual insert access" ON videos
  FOR INSERT WITH CHECK (true); -- For demo purposes, we allow all inserts. In production, use auth.uid()

-- Create policy to allow individual delete access
CREATE POLICY "Allow individual delete access" ON videos
  FOR DELETE USING (true); -- For demo purposes, we allow all deletes. In production, use auth.uid()
