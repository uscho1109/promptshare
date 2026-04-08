'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Send, Loader2 } from 'lucide-react';

export default function PromptForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    body: '',
    category: 'General',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from('prompts').insert([
      {
        title: formData.title,
        description: formData.description,
        body: formData.body,
        category: formData.category,
      },
    ]);

    if (error) {
      alert('Error: ' + error.message);
      setLoading(false);
      return;
    }

    router.push('/');
    router.refresh();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
      <div className="space-y-2">
        <label htmlFor="title" className="block text-sm font-semibold text-slate-700">제목</label>
        <input
          required
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="프롬프트의 핵심 내용을 한 줄로 요약해 주세요"
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="category" className="block text-sm font-semibold text-slate-700">카테고리</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        >
          <option value="General">전반적</option>
          <option value="Writing">글쓰기</option>
          <option value="Image">이미지 생성</option>
          <option value="Coding">코딩</option>
          <option value="Productivity">생산성</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="description" className="block text-sm font-semibold text-slate-700">설명</label>
        <input
          required
          type="text"
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="어떤 경우에 사용하는 프롬프트인가요?"
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="body" className="block text-sm font-semibold text-slate-700">프롬프트 본문 (Markdown 지원)</label>
        <textarea
          required
          id="body"
          name="body"
          value={formData.body}
          onChange={handleChange}
          rows={10}
          placeholder="# Persona\nYou are an expert...\n\n# Prompt\nPlease help me..."
          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all font-mono text-sm"
        />
      </div>

      <button
        disabled={loading}
        type="submit"
        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-all"
      >
        {loading ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            <Send className="w-5 h-5" />
            프롬프트 등록하기
          </>
        )}
      </button>
    </form>
  );
}
