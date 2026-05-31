'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useUser } from '@/providers/UserProvider';
import { Sparkles, Smartphone } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useUser();
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [countdown, setCountdown] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const sendCode = () => {
    if (countdown > 0 || !phone.match(/^1[3-9]\d{9}$/)) return;
    setCountdown(60);
    const t = setInterval(() => setCountdown(prev => { if (prev <= 1) { clearInterval(t); return 0; } return prev - 1; }), 1000);
    // Simulated SMS - in production, call SMS API
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.match(/^1[3-9]\d{9}$/)) { setError('请输入正确的手机号'); return; }
    if (code !== '1234') { setError('验证码错误，请输入1234'); return; }
    setLoading(true);
    setError('');
    try {
      await login(phone);
      router.push('/');
    } catch {
      setError('登录失败，请重试');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-72 h-72 bg-blue-400 rounded-full opacity-20 blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-300 rounded-full opacity-10 blur-3xl" />
        </div>
        <div className="relative flex flex-col justify-center px-16">
          <Link href="/" className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <span className="text-3xl font-bold text-white">阅创AI<span className="text-blue-200">写作</span></span>
          </Link>
          <h1 className="text-4xl font-extrabold text-white leading-tight mb-6">新用户免费<br />3万字额度</h1>
          <p className="text-lg text-blue-100 leading-relaxed max-w-md">
            注册即享免费额度，AI辅助创作盐选体短篇，直投工作室过稿立结。
          </p>
          <div className="flex gap-8 mt-12">
            <div><div className="text-2xl font-bold text-white">3万</div><div className="text-sm text-blue-200">免费字数</div></div>
            <div><div className="text-2xl font-bold text-white">20+</div><div className="text-sm text-blue-200">工作室渠道</div></div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 sm:px-8 bg-white">
        <div className="w-full max-w-md">
          <Link href="/" className="lg:hidden flex items-center gap-2 justify-center mb-10">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">阅创AI<span className="text-blue-600">写作</span></span>
          </Link>

          <h2 className="text-3xl font-bold text-slate-900 mb-2">登录/注册</h2>
          <p className="text-slate-500 mb-8">手机号即账号，未注册自动创建</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">手机号</label>
              <div className="relative">
                <Smartphone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="输入手机号" maxLength={11}
                  className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-400 focus:bg-white transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">验证码</label>
              <div className="flex gap-3">
                <input type="text" value={code} onChange={e => setCode(e.target.value)} placeholder="输入验证码" maxLength={6}
                  className="flex-1 px-4 py-3.5 bg-slate-50 border-2 border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-400 focus:bg-white transition-all" />
                <button type="button" onClick={sendCode} disabled={countdown > 0}
                  className="px-4 py-3.5 text-sm font-medium text-blue-600 border-2 border-blue-200 rounded-xl hover:bg-blue-50 disabled:opacity-50 shrink-0">
                  {countdown > 0 ? `${countdown}秒` : '发送验证码'}
                </button>
              </div>
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-200 disabled:opacity-70 transition-all">
              {loading ? '登录中...' : '登录 / 注册'}
            </button>
            <p className="text-xs text-slate-400 text-center">未注册手机号登录即自动注册 · 新用户免费3万字额度</p>
          </form>
        </div>
      </div>
    </div>
  );
}
