import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { tipArticles } from '@/lib/writing-tips-content';
import { ArrowLeft, Clock, User } from 'lucide-react';

interface TipPageProps {
  params: Promise<{ id: string }>;
}

export default async function TipPage({ params }: TipPageProps) {
  const { id } = await params;
  const article = tipArticles.find((a) => a.id === id);
  if (!article) notFound();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white">
        <article className="max-w-2xl mx-auto px-6 py-12">
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium mb-8">
            <ArrowLeft className="w-4 h-4" /> 返回首页
          </Link>

          <h1 className="text-2xl font-extrabold text-slate-900 mb-4 leading-snug">{article.title}</h1>

          <div className="flex items-center gap-4 text-sm text-slate-400 mb-8">
            <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{article.author}</span>
            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{article.date}</span>
          </div>

          <div className="prose prose-slate max-w-none text-base leading-relaxed">
            {article.content.split('\n\n').map((para, i) => {
              if (para.startsWith('**') && para.includes('**')) {
                return <h3 key={i} className="text-lg font-bold text-slate-800 mt-8 mb-3">{para.replace(/\*\*/g, '')}</h3>;
              }
              if (para.startsWith('1. ') || para.startsWith('2. ') || para.startsWith('3. ') || para.startsWith('4. ') || para.startsWith('5. ')) {
                return <p key={i} className="text-slate-700 mb-3 ml-4">{para}</p>;
              }
              return <p key={i} className="text-slate-700 mb-4">{para}</p>;
            })}
          </div>

          <div className="mt-12 pt-8 border-t border-slate-200">
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-200 hover:from-blue-700 hover:to-blue-800 transition-all">
              返回投稿中心
            </Link>
          </div>
        </article>
      </main>
    </>
  );
}
