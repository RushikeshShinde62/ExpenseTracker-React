import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://mxezfqomxfrvhhqwloeq.supabase.co';
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im14ZXpmcW9teGZydmhocXdsb2VxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM2ODcyMDgsImV4cCI6MjA2OTI2MzIwOH0.xsZ9PPK2bzvuW_6AHhHv-OlXGMPJ2Y5BQp3x0gT43JU";

export const supabase = createClient(supabaseUrl, supabaseKey);
