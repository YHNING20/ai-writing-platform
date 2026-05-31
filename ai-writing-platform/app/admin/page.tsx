'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import { supabase } from '@/lib/supabase';
import { Users, FileText, TrendingUp, Zap } from 'lucide-react';

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [data, setData] = useState<{ users: any[]; quotas: any[] }>({ users: [], quotas: [] });
  const [loading, setLoading] = useState(true);

  const handleAuth = () => {
    if (pw === 'yuechuang2026') { setAuthed(true); setError(''); } else { setError('密码错误'); }
  };

  useEffect(() => {
    if (!authed) return;
    (async () => {
      const [{ data: users }, { data: quotas }] = await Promise.all([
        supabase.from('users').select('*').order('created_at', { ascending: false }),
        supabase.from('quotas').select('*'),
      ]);
      setData({ users: users || [], quotas: quotas || [] });
      setLoading(false);
    })();
  }, []);

  const totalUsers = data.users.length;
  const totalWords = data.quotas.reduce((sum, q) => sum + q.used_words, 0);
  const payingUsers = data.quotas.filter(q => q.limit_words > 30000).length;

  const getQuota = (phone: string) => data.quotas.find(q => q.phone === phone);

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 max-w-sm w-full mx-4">
          <h1 className="text-xl font-bold text-slate-900 mb-2">管理后台</h1>
          <p className="text-sm text-slate-500 mb-4">请输入管理密码</p>
          <input type="password" value={pw} onChange={e => setPw(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') handleAuth(); }}
            placeholder="输入密码" className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-400 mb-3" />
          {error && <p className="text-sm text-red-500 mb-2">{error}</p>}
          <button onClick={handleAuth}
            className="w-full py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all">进入</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <h1 className="text-2xl font-extrabold text-slate-900 mb-6">管理后台</h1>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <StatCard icon={Users} label="注册用户" value={String(totalUsers)} color="text-blue-600" bg="bg-blue-50" />
            <StatCard icon={FileText} label="累计生成" value={(totalWords / 10000).toFixed(1) + '万字'} color="text-purple-600" bg="bg-purple-50" />
            <StatCard icon={Zap} label="付费用户" value={String(payingUsers)} color="text-amber-600" bg="bg-amber-50" />
          </div>

          {loading ? (
            <p className="text-slate-400 text-center py-12">加载中...</p>
          ) : (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">手机号</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">昵称</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500">注册时间</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500">已用字数</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500">总额度</th>
                    <th className="text-center px-6 py-3 text-xs font-semibold text-slate-500">状态</th>
                  </tr>
                </thead>
                <tbody>
                  {data.users.map((u) => {
                    const q = getQuota(u.phone);
                    const used = q?.used_words || 0;
                    const limit = q?.limit_words || 30000;
                    const ratio = limit > 0 ? used / limit : 0;
                    return (
                      <tr key={u.phone} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="px-6 py-4 text-sm text-slate-700">{u.phone.slice(0, 3)}****{u.phone.slice(-4)}</td>
                        <td className="px-6 py-4 text-sm text-slate-700">{u.nickname || '-'}</td>
                        <td className="px-6 py-4 text-sm text-slate-500">{new Date(u.created_at).toLocaleDateString('zh-CN')}</td>
                        <td className="px-6 py-4 text-sm text-slate-700 text-right">{(used / 1000).toFixed(1)}k</td>
                        <td className="px-6 py-4 text-sm text-slate-700 text-right">{limit >= 999999 ? '不限' : (limit / 10000).toFixed(0) + '万'}</td>
                        <td className="px-6 py-4 text-center">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                            ratio >= 1 ? 'bg-red-100 text-red-700' : ratio > 0.8 ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {ratio >= 1 ? '已用完' : ratio > 0.8 ? '即将用完' : '正常'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {data.users.length === 0 && (
                <p className="text-center py-12 text-slate-400">暂无用户数据</p>
              )}
            </div>
          )}
        </div>
      </main>
    </>
  );
}

function StatCard({ icon: Icon, label, value, color, bg }: { icon: any; label: string; value: string; color: string; bg: string }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4">
      <div className={`${bg} p-3 rounded-xl`}><Icon className={`w-5 h-5 ${color}`} /></div>
      <div>
        <div className="text-2xl font-bold text-slate-900">{value}</div>
        <div className="text-xs text-slate-400">{label}</div>
      </div>
    </div>
  );
}
