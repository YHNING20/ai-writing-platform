import Navbar from '@/components/layout/Navbar';
import { mockUserStats, mockDrafts } from '@/lib/mock-data';
import { PenTool, Send, TrendingUp, Calendar, FileText, Clock, Sparkles, ArrowRight, Plus } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const statsConfig = [
    { label: '创作总字数', value: (mockUserStats.totalWords / 10000).toFixed(1) + '万', icon: PenTool, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: '投稿次数', value: String(mockUserStats.totalSubmissions), icon: Send, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: '过稿率', value: mockUserStats.acceptanceRate + '%', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { label: '活跃天数', value: String(mockUserStats.daysActive), icon: Calendar, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-extrabold text-slate-900">工作台</h1>
              <p className="text-sm text-slate-500 mt-1">欢迎回来，创作者</p>
            </div>
            <Link href="/workspace" className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-200 hover:from-blue-700 hover:to-blue-800 transition-all">
              <Plus className="w-4 h-4" /> 新建创作
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {statsConfig.map((stat) => (
              <div key={stat.label} className="bg-white rounded-xl border border-slate-200 p-5 hover-lift">
                <div className="flex items-center gap-3">
                  <div className={`${stat.bg} p-2.5 rounded-xl`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                    <div className="text-xs text-slate-400">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-slate-900">最近创作</h2>
                  <Link href="/workspace" className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1">
                    查看全部 <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <div className="space-y-3">
                  {mockDrafts.map((draft) => (
                    <Link key={draft.id} href="/workspace" className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-slate-800 truncate">{draft.title}</h3>
                        <p className="text-xs text-slate-400 mt-0.5 truncate">{draft.preview}</p>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-400">
                          <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> {draft.modelUsed}</span>
                          <span>{draft.wordCount.toLocaleString()} 字</span>
                          <span>{draft.updatedAt}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-4">快捷操作</h2>
                <div className="space-y-2">
                  {[
                    { label: '选模板创作', desc: '从模板开始你的创作', href: '/workspace' },
                    { label: '查看投稿渠道', desc: '找到合适的收稿工作室', href: '/contribution' },
                    { label: '继续上次创作', desc: '从上次中断处继续', href: '/workspace' },
                  ].map((action) => (
                    <Link key={action.label} href={action.href} className="block p-3 rounded-lg hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200">
                      <div className="text-sm font-medium text-slate-700">{action.label}</div>
                      <div className="text-xs text-slate-400 mt-0.5">{action.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      
    </>
  );
}
