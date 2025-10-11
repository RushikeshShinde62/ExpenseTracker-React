import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://sdmfftcywgnmwxtndlap.supabase.co';
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNkbWZmdGN5d2dubXd4dG5kbGFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgwODI5MjUsImV4cCI6MjA2MzY1ODkyNX0.K-GxQBZewLegCTdotsFjU9FtCqoQBMldNvkmvAhq-hc";

export const supabase = createClient(supabaseUrl, supabaseKey);
 