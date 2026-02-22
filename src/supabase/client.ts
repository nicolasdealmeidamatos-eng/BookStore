import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://khcajbcbjnfuqnlhrcyz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtoY2FqYmNiam5mdXFubGhyY3l6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEwMDkwMTQsImV4cCI6MjA4NjU4NTAxNH0.Uia4dHh5otUp2uSdb9OBTjNWRq-PT9Us1sQayIIBppc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
