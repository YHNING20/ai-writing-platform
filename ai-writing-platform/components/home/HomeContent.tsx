'use client';

import { useState, useEffect, useRef } from 'react';
import { studios } from '@/lib/mock-data';
import { tipArticles } from '@/lib/writing-tips-content';
import { useNotifications } from '@/providers/NotificationProvider';
import { useRouter } from 'next/navigation';
import { Search, Mail, CheckCircle2, Send, PenTool, BookOpen, Users, Lightbulb } from 'lucide-react';
import Link from 'next/link';
import NavTicker from './NavTicker';

const shortStoryCount = studios.filter(s => s.type === 'short-story').length;
const scriptCount = studios.filter(s => s.type === 'script').length;
const bothCount = studios.filter(s => s.type === 'both').length;
const totalCount = studios.length;

const typeFilters = [
  { value: 'all', label: '全部', count: totalCount },
  { value: 'short-story', label: '短篇', count: shortStoryCount + bothCount },
  { value: 'script', label: '剧本', count: scriptCount + bothCount },
];

const navItems = [
  { id: 'contribution', href: '/', label: '投稿中心', icon: Send, active: true },
  { id: 'create', href: '/workspace', label: '创作中心', icon: PenTool },
  { id: 'community', href: '#', label: '创作社区', icon: Users },
  { id: 'characters', href: '#', label: '角色库', icon: BookOpen },
];

const fallbackNotes = [
  { id: 'f1', userName: '星辰大海', workTitle: '穿越千年来爱你', studioName: '清秋文化', timestamp: 0 },
  { id: 'f2', userName: '北冥有鱼', workTitle: '暗夜追踪', studioName: '芒果文化', timestamp: 0 },
  { id: 'f3', userName: '落笔成诗', workTitle: '总裁的替身', studioName: '热岛文化', timestamp: 0 },
  { id: 'f4', userName: '墨染青衣', workTitle: '仙途漫漫', studioName: '跃金文化', timestamp: 0 },
  { id: 'f5', userName: '清风明月', workTitle: '甜度超标', studioName: '九州短剧', timestamp: 0 },
  { id: 'f6', userName: '浮生若梦', workTitle: '重生之逆袭', studioName: '云景文化', timestamp: 0 },
];

export default function HomeContent() {
  const router = useRouter();
  const [typeFilter, setTypeFilter] = useState('all');
  const [search, setSearch] = useState('');
  const { notifications } = useNotifications();
  const [noteIndex, setNoteIndex] = useState(0);

  const displayNotes = notifications.length >= 5 ? notifications.slice(0, 6) : [...notifications, ...fallbackNotes].slice(0, 6);

  // Cycle through highlighted notification
  useEffect(() => {
    const timer = setInterval(() => { setNoteIndex(prev => (prev + 1) % displayNotes.length); }, 3000);
    return () => clearInterval(timer);
  }, [displayNotes.length]);

  const filtered = studios.filter((s) => {
    if (typeFilter === 'all') return true;
    return s.type === typeFilter || s.type === 'both';
  }).filter((s) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return s.studioName.toLowerCase().includes(q) || s.editorName.toLowerCase().includes(q) || s.requirements.toLowerCase().includes(q);
  });

  const currentNote = displayNotes[noteIndex];

  return (
    <div className="flex flex-col h-[calc(100vh-64px)]">
      {/* Navigation ticker */}
      <NavTicker />

      <div className="flex flex-1 overflow-hidden">
        {/* ====== LEFT SIDEBAR ====== */}
        <div className="w-48 shrink-0 border-r border-slate-200 bg-slate-50 flex flex-col py-4">
          <nav className="flex-1 px-2 space-y-0.5 mt-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  item.active
                    ? 'bg-blue-100 text-blue-700 font-medium'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="px-3 mt-4">
            <button
              onClick={() => router.push('/workspace')}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-200 hover:from-blue-700 hover:to-blue-800 transition-all"
            >
              <PenTool className="w-4 h-4" />
              创建作品
            </button>
          </div>
        </div>

        {/* ====== CENTER - Studio Cards ====== */}
        <div className="flex-1 overflow-y-auto bg-white">
          <div className="sticky top-0 z-10 bg-white border-b border-slate-200 px-6 py-3">
            <h1 className="text-lg font-bold text-slate-900 mb-3">投稿渠道</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {typeFilters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setTypeFilter(f.value)}
                    className={`px-4 py-1.5 text-sm rounded-lg transition-colors ${
                      typeFilter === f.value ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {f.label}({f.count})
                  </button>
                ))}
              </div>
              <div className="flex-1" />
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="搜索工作室/编辑..."
                  className="pl-9 pr-4 py-1.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-400 w-52"
                />
              </div>
            </div>
          </div>

          <div className="px-6 py-4 space-y-4">
            {filtered.map((s) => (
              <div key={s.id} className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-200 transition-colors">
                <div className="flex items-center gap-2 flex-wrap text-sm mb-2">
                  <span className="font-bold text-slate-900 text-base">{s.studioName}</span>
                  <span className="text-slate-300">—</span>
                  <span className="text-slate-500">编辑：</span>
                  <span className="font-medium text-slate-700">{s.editorName}</span>
                  <span className="text-slate-300">—</span>
                  <span className="px-1.5 py-0.5 bg-blue-50 text-blue-600 text-xs font-medium rounded">{s.wordCountK}</span>
                  <span className="text-slate-300">—</span>
                  <span className="font-medium text-green-600">{s.price}</span>
                  <span className="text-slate-300">—</span>
                  <span className={`text-xs font-medium ${s.settlement === '立结' ? 'text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded' : s.settlement === '周结' ? 'text-purple-600 bg-purple-50 px-1.5 py-0.5 rounded' : 'text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded'}`}>{s.settlement}</span>
                  <span className="text-slate-300">—</span>
                  <a href={`mailto:${s.email}`} className="text-blue-600 hover:underline text-xs flex items-center gap-0.5">
                    <Mail className="w-3 h-3" /> {s.email}
                  </a>
                  {s.status === 'urgent' && (
                    <span className="text-[10px] text-red-500 bg-red-50 px-1.5 py-0.5 rounded-full font-medium">急稿</span>
                  )}
                </div>

                <div className="text-sm text-slate-500 mb-3">
                  <span>收稿方向：{s.requirements}</span>
                  {s.note && <span className="text-orange-500 font-medium ml-2">{s.note}</span>}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-0.5 bg-slate-100 text-slate-600 text-xs rounded-md">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ====== RIGHT SIDEBAR ====== */}
        <div className="w-80 shrink-0 border-l border-slate-200 bg-slate-50 overflow-y-auto p-4 flex flex-col gap-0">
          {/* 上方：投稿成功消息 (循环播放) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 mb-4">
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              投稿成功
            </h3>
            {/* Highlighted */}
            {currentNote && (
              <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-3 mb-2 border border-green-100">
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      恭喜 <span className="font-semibold text-slate-900">{currentNote.userName}</span>！
                    </p>
                    <p className="text-sm text-slate-600">
                      投稿《<span className="font-semibold text-blue-600">{currentNote.workTitle}</span>》被 <span className="font-semibold text-slate-900">{currentNote.studioName}</span> 录用
                    </p>
                  </div>
                </div>
              </div>
            )}
            {/* List */}
            <div className="space-y-1.5">
              {displayNotes.map((n, i) => (
                <div key={n.id} className={`flex items-start gap-2 px-2 py-1.5 rounded-lg text-xs transition-colors ${i === noteIndex ? 'bg-blue-50' : ''}`}>
                  <CheckCircle2 className={`w-3 h-3 mt-0.5 shrink-0 ${i === noteIndex ? 'text-green-500' : 'text-slate-300'}`} />
                  <div className="min-w-0">
                    <p className="text-slate-600 truncate text-xs">
                      恭喜 <span className="font-medium">{n.userName}</span>！《{n.workTitle}》被{n.studioName}录用
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 下方：投稿心得 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex-1">
            <h3 className="text-sm font-bold text-slate-800 mb-3 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              投稿心得
            </h3>
            <div className="space-y-2.5">
              {tipArticles.map((tip) => (
                <Link
                  key={tip.id}
                  href={`/tip/${tip.id}`}
                  className="block rounded-lg p-3 border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-colors"
                >
                  <h4 className="text-sm font-medium text-slate-800 mb-1 hover:text-blue-600 transition-colors">{tip.title}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2">{tip.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
