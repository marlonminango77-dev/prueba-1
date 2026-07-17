import { createClient } from '@supabase/supabase-js'

// Create a single supabase client for interacting with your database
export const supabase = createClient(
    'https://wmoqyejqobtppnntisok.supabase.co', 
    'sb_publishable_FB63fv3zS0uFSU3V1i3VCA_zxLTwNki')