import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  
  if (!url || !key) return NextResponse.json({ error: 'No supabase config' });
  
  const supabase = createClient(url, key);
  
  // Try simple query first
  const { data, error } = await supabase.from('blogs').select('*');
  
  return NextResponse.json({ 
    count: data?.length ?? 0,
    error: error?.message ?? null,
    columns: data?.[0] ? Object.keys(data[0]) : [],
    sample: data?.[0] ?? null,
  });
}
