import { supabase } from '@/lib/supabase';
import PromptCard from '@/components/PromptCard';
import { Sparkles } from 'lucide-react';

export const revalidate = 0; // 항상 최신 데이터를 보여주기 위해 SSR 설정

export default async function Home() {
  const { data: prompts, error } = await supabase
    .from('prompts')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching prompts:', error);
  }

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4 py-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-sm font-semibold border border-blue-100 mb-2">
          <Sparkles className="w-4 h-4" />
          가장 인기 있는 프롬프트들
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
          똑똑한 프롬프트로 <br /> 
          <span className="text-blue-600">더 나은 결과</span>를 만드세요.
        </h1>
        <p className="max-w-2xl mx-auto text-slate-500 text-lg">
          프롬프트 엔지니어링 커뮤니티가 공유하는 검증된 프롬프트들을 탐색해 보세요.
        </p>
      </div>

      <section>
        {prompts && prompts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prompts.map((prompt: any) => (
              <PromptCard
                key={prompt.id}
                id={prompt.id}
                title={prompt.title}
                description={prompt.description}
                category={prompt.category}
                createdAt={prompt.created_at}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
            <p className="text-slate-500 mb-4">아직 등록된 프롬프트가 없습니다.</p>
          </div>
        )}
      </section>
    </div>
  );
}
