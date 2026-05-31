'use client';

import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { studios, mockSubmissions } from '@/lib/mock-data';
import Badge from '@/components/ui/Badge';
import Tabs from '@/components/ui/Tabs';
import { useNotifications } from '@/providers/NotificationProvider';
import { Mail, MessageCircle, Clock, FileText, TrendingUp, Send, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'error' | 'info' | 'default' }> = {
  accepted: { label: '已过稿', variant: 'success' },
  reviewing: { label: '审核中', variant: 'warning' },
  pending: { label: '待审核', variant: 'info' },
  rejected: { label: '未通过', variant: 'error' },
};

const typeFilters = [
  { value: 'all', label: '全部' },
  { value: 'short-story', label: '收短篇' },
  { value: 'script', label: '收剧本' },
  { value: 'both', label: '都收' },
];

export default function ContributionPage() {
  const [tab, setTab] = useState('studios');
  const [filter, setFilter] = useState('all');
  const { notifications } = useNotifications();

  const filteredStudios = filter === 'all'
    ? studios
    : studios.filter((s) => s.type === filter);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <div className="bg-gradient-to-b from-blue-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center">
              <h1 className="text-4xl font-extrabold text-slate-900">投稿中心</h1>
              <p className="mt-3 text-lg text-slate-500">直接投稿到下游工作室编辑，过稿立结</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Tabs
            tabs={[
              { value: 'studios', label: '工作室编辑' },
              { value: 'my', label: '我的投稿' },
              { value: 'feed', label: '投稿动态' },
            ]}
            value={tab}
            onChange={setTab}
            className="mb-8"
          />

          {/* Studios tab */}
          {tab === 'studios' && (
            <>
              <div className="flex items-center gap-2 mb-6">
                {typeFilters.map((f) => (
                  <button
                    key={f.value}
                    onClick={() => setFilter(f.value)}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                      filter === f.value
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-blue-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStudios.map((studio) => (
                  <div key={studio.id} className="bg-white border border-slate-200 rounded-2xl p-6 hover-lift">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-lg"
                          style={{ backgroundColor: studio.type === 'script' ? '#ef4444' : studio.type === 'short-story' ? '#3b82f6' : '#8b5cf6' }}
                        >
                          {studio.studioName[0]}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-slate-900">{studio.studioName}</h3>
                          <p className="text-xs text-slate-400">{studio.type === 'script' ? '收剧本' : studio.type === 'short-story' ? '收短篇' : '短篇+剧本'}</p>
                        </div>
                      </div>
                      <Badge variant={studio.status === 'urgent' ? 'error' : studio.status === 'active' ? 'success' : 'default'}>
                        {studio.status === 'urgent' ? '急稿' : studio.status === 'active' ? '收稿中' : '暂停'}
                      </Badge>
                    </div>

                    {/* Editor info */}
                    <div className="bg-slate-50 rounded-xl p-3 mb-3 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-400">编辑:</span>
                        <span className="font-medium text-slate-700">{studio.editorName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="w-3 h-3 text-slate-400" />
                        <span className="text-slate-600">{studio.email}</span>
                      </div>
                      {studio.wechat && (
                        <div className="flex items-center gap-2">
                          <MessageCircle className="w-3 h-3 text-green-500" />
                          <span className="text-slate-600">{studio.wechat}</span>
                        </div>
                      )}
                    </div>

                    <div className="space-y-1.5 text-xs text-slate-500 mb-3">
                      <div className="flex justify-between">
                        <span>稿费:</span>
                        <span className="font-medium text-slate-700">{studio.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>要求:</span>
                        <span className="font-medium text-slate-700 text-right max-w-[180px] truncate">{studio.requirements}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>响应:</span>
                        <span className="text-slate-600">{studio.responseTime}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href="/workspace"
                        className="flex-1 text-center py-2 text-xs font-semibold bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all"
                      >
                        <Send className="w-3 h-3 inline mr-1" />
                        去创作投稿
                      </Link>
                      <a
                        href={`mailto:${studio.email}`}
                        className="py-2 px-3 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:border-blue-200 transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* My submissions tab */}
          {tab === 'my' && (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">作品名称</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">投稿工作室</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">编辑</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">字数</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">日期</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {mockSubmissions.map((sub) => {
                    const s = statusMap[sub.status];
                    return (
                      <tr key={sub.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <FileText className="w-4 h-4 text-slate-400" />
                            <span className="text-sm font-medium text-slate-800">{sub.title}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600">{sub.studioName}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{sub.editorName}</td>
                        <td className="px-6 py-4 text-sm text-slate-600">{sub.wordCount.toLocaleString()}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">{sub.submitDate}</td>
                        <td className="px-6 py-4"><Badge variant={s.variant}>{s.label}</Badge></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Feed tab */}
          {tab === 'feed' && (
            <div className="space-y-3">
              {notifications.slice(0, 15).map((n) => (
                <div key={n.id} className="flex items-center gap-3 bg-white border border-slate-200 rounded-xl px-4 py-3 hover:border-green-200 transition-colors animate-slide-up">
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700 truncate">
                      <span className="font-semibold text-slate-900">{n.userName}</span>
                      {` 刚刚向 `}
                      <span className="font-semibold text-slate-900">{n.studioName}</span>
                      {` 投稿了《${n.workTitle}》`}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">刚刚</p>
                  </div>
                  <Badge variant="success" size="sm">已投稿</Badge>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
      
    </>
  );
}
