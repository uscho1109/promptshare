import Link from 'next/link';
import { Tag, Calendar } from 'lucide-react';

interface PromptCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  createdAt: string;
}

export default function PromptCard({ id, title, description, category, createdAt }: PromptCardProps) {
  const formattedDate = new Date(createdAt).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Link 
      href={`/prompts/${id}`}
      className="block group bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-500 hover:shadow-lg transition-all"
    >
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100">
            <Tag className="w-3 h-3" />
            {category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
            <Calendar className="w-3 h-3" />
            {formattedDate}
          </span>
        </div>
        
        <div>
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
            {title}
          </h3>
          <p className="mt-1 text-sm text-slate-600 line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
}
