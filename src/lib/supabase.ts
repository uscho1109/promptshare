import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// 빌드 타임이나 정적 분석 시점에 에러가 발생하는 것을 방지하기 위해 Proxy 사용
export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : new Proxy({} as any, {
      get: (target, prop) => {
        if (typeof window === 'undefined') {
          console.warn(`Warning: Attempted to access supabase.${String(prop)} but environment variables are missing.`);
        }
        return () => {
          throw new Error('Supabase client is not initialized. Please check your .env.local file and ensure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY are set.');
        };
      }
    });
