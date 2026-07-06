import { createClient } from '@supabase/supabase-js';
export const sessionId = process.env.NEXT_PUBLIC_SESSION_ID || '2026-space-sound-1';
export const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
