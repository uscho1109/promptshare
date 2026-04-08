'use client';

import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CopyButtonProps {
  content: string;
}

export default function CopyButton({ content }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`
        flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all shadow-sm
        ${copied 
          ? 'bg-green-500 text-white hover:bg-green-600' 
          : 'bg-slate-900 text-white hover:bg-slate-800 active:scale-95'
        }
      `}
    >
      {copied ? (
        <>
          <Check className="w-5 h-5 text-white" />
          복사 완료!
        </>
      ) : (
        <>
          <Copy className="w-5 h-5" />
          프롬프트 복사하기
        </>
      )}
    </button>
  );
}
