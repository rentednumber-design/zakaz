import { createClient } from '@supabase/supabase-js';

// This client uses the service role key which has admin privileges
// It should only be used in server-side code and never exposed to the browser
export const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
        auth: {
            autoRefreshToken: false,
            persistSession: false
        }
    }
);
