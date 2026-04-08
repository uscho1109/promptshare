import PromptForm from '@/components/PromptForm';
import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default function UploadPage() {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex flex-col gap-4">
        <Link 
          href="/" 
          className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          목록으로 돌아가기
        </Link>
        <div className="space-y-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">프롬프트 공유</h1>
          <p className="text-slate-500">당신만의 창의적인 프롬프트를 커뮤니티와 공유해 보세요.</p>
        </div>
      </div>

      <PromptForm />
    </div>
  );
}
