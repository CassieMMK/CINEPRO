import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// Supabase Admin Client (using service_role_key for server-side operations)
const supabaseUrl = process.env.VITE_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error('Missing Supabase server-side environment variables.');
  process.exit(1);
}

const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

app.use(cors());
app.use(express.json());

// Logically rigorous validation schema
const videoSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  url: z.string().url('Invalid video URL'),
  description: z.string().optional(),
  user_id: z.string().uuid('Invalid User ID'),
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Example endpoint: Register a new video (Backend logic)
app.post('/api/videos', async (req, res) => {
  try {
    const validatedData = videoSchema.parse(req.body);
    
    const { data, error } = await supabaseAdmin
      .from('videos')
      .insert([validatedData])
      .select()
      .single();

    if (error) throw error;

    res.status(201).json({ success: true, data });
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ success: false, errors: error.issues });
    }
    console.error('Server Error:', error);
    res.status(500).json({ success: false, message: error.message || 'Internal Server Error' });
  }
});

// Example endpoint: Get all videos
app.get('/api/videos', async (req, res) => {
  try {
    const { data, error } = await supabaseAdmin
      .from('videos')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ success: true, data });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

export default app;
