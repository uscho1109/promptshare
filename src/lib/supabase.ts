import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  // 브라우저가 아닌 서버 환경에서만 경고를 출력 (빌드 타임 등)
  if (typeof window === 'undefined') {
    console.warn('Warning: Supabase environment variables are missing. Check your .env.local file.');
  }
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
