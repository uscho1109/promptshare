import { supabase } from '@/lib/supabase';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import CopyButton from '@/components/client/CopyButton';
import { Tag, Calendar, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export const revalidate = 60; // 60초마다 데이터 갱신 (선택사항)

interface PromptDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PromptDetailPage({ params }: PromptDetailPageProps) {
  const { id } = await params;

  const { data: prompt, error } = await supabase
    .from('prompts')
    .select('*')
    .eq('id', id)
    .single();

  if (error || !prompt) {
    notFound();
  }

  const formattedDate = new Date(prompt.created_at).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Navigation */}
      <Link 
        href="/" 
        className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        목록으로 돌아가기
      </Link>

      {/* Header Section */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold bg-blue-50 text-blue-700 border border-blue-100">
            <Tag className="w-4 h-4" />
            {prompt.category}
          </span>
          <span className="inline-flex items-center gap-1 text-sm text-slate-400">
            <Calendar className="w-4 h-4" />
            {formattedDate}
          </span>
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            {prompt.title}
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed max-w-2xl">
            {prompt.description}
          </p>
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-slate-100">
          <CopyButton content={prompt.body} />
        </div>
      </div>

      {/* Content Section (Markdown) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <div className="flex items-center gap-2 mb-8 pb-4 border-b border-slate-100">
          <div className="w-1.5 h-6 bg-blue-600 rounded-full" />
          <h2 className="text-2xl font-bold text-slate-900">프롬프트 상세 본문</h2>
        </div>
        
        <article className="prose prose-slate max-w-none prose-headings:font-black prose-headings:text-slate-900 prose-p:text-slate-600 prose-code:text-blue-600 prose-code:bg-blue-50 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-pre:rounded-2xl">
          <ReactMarkdown>{prompt.body}</ReactMarkdown>
        </article>
      </div>
    </div>
  );
}
