
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

// Access process.env directly. 
// We provide placeholder values to prevent the 'supabaseUrl is required' error 
// if the environment variables are not yet set in the project settings.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
