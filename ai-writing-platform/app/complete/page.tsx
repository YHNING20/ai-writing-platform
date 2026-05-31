'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import { studios } from '@/lib/mock-data';
import { Copy, Download, Check, Mail, Sparkles, ArrowLeft, Send, TrendingUp, Clock, FileText } from 'lucide-react';

interface WorkData {
  title: string;
  content: string;
  genre: string;
  wordCount: number;
}

export default function CompletePage() {
  const router = useRouter();
  const [work, setWork] = useState<WorkData | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState('');

  useEffect(() => {
    const raw = localStorage.getItem('completed_work');
    if (raw) {
      try { setWork(JSON.parse(raw)); } catch { /* ignore */ }
    }
  }, []);

  if (!work) {
    return (
      <>
        <Navbar />
        <main className="flex-1 flex items-center justify-center bg-slate-50">
          <div className="text-center">
            <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">没有已完成的作品</p>
            <Link href="/workspace" className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold rounded-xl">去创作</Link>
          </div>
        </main>
      </>
    );
  }

  // Match studios based on genre
  const matchedStudios = studios
    .filter(s => {
      const req = s.requirements.toLowerCase();
      const tags = s.tags.join(' ').toLowerCase();
      const g = work.genre.toLowerCase();
      return req.includes(g) || tags.includes(g) || s.type === 'both';
    })
    .slice(0, 5);

  const handleCopy = async () => {
    try { await navigator.clipboard.writeText(work.content); setCopied(true); setTimeout(() => setCopied(false), 2000); }
    catch { alert('复制失败，请手动选中文字复制'); }
  };

  const handleDownload = () => {
    const b = new Blob([work.content], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(b);
    a.download = `${work.title || '短篇作品'}.txt`;
    a.click();
  };

  const handleCopyEmail = async (email: string) => {
    try { await navigator.clipboard.writeText(email); setCopiedEmail(email); setTimeout(() => setCopiedEmail(''), 2000); }
    catch { alert('复制失败，请手动复制邮箱地址'); }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 py-10">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-purple-500" />
                作品已完成
              </h1>
              <p className="text-sm text-slate-500 mt-1">{work.title}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400">{work.wordCount.toLocaleString()} 字</span>
              <span className="text-sm text-slate-400">·</span>
              <span className="text-sm text-slate-400">{work.genre}</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left: Preview + Actions */}
            <div className="lg:col-span-3 space-y-6">
              {/* Preview */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                <h2 className="text-lg font-bold text-slate-900 mb-6 text-center">{work.title}</h2>
                <div className="text-sm leading-relaxed text-slate-700 whitespace-pre-wrap max-h-[500px] overflow-y-auto"
                  style={{ fontFamily: 'Georgia, "Noto Serif SC", serif' }}>
                  {work.content}
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-3">
                <button onClick={handleCopy}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all shadow-md">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? '已复制到剪贴板' : '复制全文'}
                </button>
                <button onClick={handleDownload}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-white border-2 border-slate-200 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors">
                  <Download className="w-4 h-4" />下载TXT文件
                </button>
                <Link href="/workspace"
                  className="flex items-center justify-center gap-2 py-3 px-6 bg-white border-2 border-slate-200 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-colors">
                  <ArrowLeft className="w-4 h-4" />继续创作
                </Link>
              </div>
            </div>

            {/* Right: Recommended studios */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <Send className="w-5 h-5 text-green-500" />
                <h2 className="text-lg font-bold text-slate-900">推荐投稿渠道</h2>
              </div>
              <p className="text-sm text-slate-500 mb-4">根据你的作品题材，推荐以下收稿工作室</p>

              {matchedStudios.map(s => (
                <div key={s.id} className="bg-white rounded-xl border border-slate-200 p-5 hover:border-green-200 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{s.studioName}</h3>
                      <p className="text-xs text-slate-400">{s.type === 'script' ? '收剧本' : s.type === 'short-story' ? '收短篇' : '短篇+剧本'}</p>
                    </div>
                    {s.status === 'urgent' && (
                      <span className="text-[10px] text-red-500 bg-red-50 px-2 py-0.5 rounded-full font-medium">急稿</span>
                    )}
                  </div>

                  <div className="space-y-1.5 text-xs text-slate-500 mb-3">
                    <div className="flex justify-between">
                      <span>编辑</span>
                      <span className="font-medium text-slate-700">{s.editorName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>稿费</span>
                      <span className="font-medium text-green-600">{s.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>结算</span>
                      <span className="text-slate-600">{s.settlement}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>响应</span>
                      <span className="text-slate-600">{s.responseTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 flex items-center gap-1.5 bg-slate-50 rounded-lg px-3 py-2 text-xs">
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <span className="text-slate-600 truncate">{s.email}</span>
                    </div>
                    <button onClick={() => handleCopyEmail(s.email)}
                      className={`shrink-0 px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                        copiedEmail === s.email ? 'bg-green-100 text-green-700' : 'bg-purple-50 text-purple-600 hover:bg-purple-100'
                      }`}>
                      {copiedEmail === s.email ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <a href={`mailto:${s.email}`}
                      className="shrink-0 px-3 py-2 text-xs font-medium bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                      发邮件
                    </a>
                  </div>
                </div>
              ))}

              <Link href="/"
                className="block w-full text-center py-3 text-sm font-medium text-blue-600 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                查看全部投稿渠道 →
              </Link>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
