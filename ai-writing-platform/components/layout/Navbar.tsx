'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { User, Sparkles, LogOut, Zap } from 'lucide-react';
import { useUser } from '@/providers/UserProvider';

export default function Navbar() {
  const router = useRouter();
  const { user, isLoggedIn, remainingQuota, quotaLimit, logout } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-full mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group shrink-0 mr-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold text-slate-900">
              阅创AI<span className="text-blue-600">写作</span>
            </span>
          </Link>

          <div className="hidden sm:flex items-center gap-4">
            {isLoggedIn && (
              <div className="flex items-center gap-1.5 text-xs">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                <span className="text-slate-500">剩余</span>
                <span className={`font-bold ${remainingQuota > 5000 ? 'text-green-600' : remainingQuota > 0 ? 'text-amber-600' : 'text-red-600'}`}>
                  {Math.floor(remainingQuota / 1000)}k
                </span>
                <span className="text-slate-400">/{(quotaLimit / 10000).toFixed(0)}万字</span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/workspace"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-blue-200 hover:from-blue-700 hover:to-blue-800 transition-all"
            >
              <Sparkles className="w-4 h-4" /> 创建作品
            </Link>

            {isLoggedIn ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800"
                >
                  <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-600" />
                  </div>
                </button>
                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                    <div className="absolute right-0 mt-1 w-40 bg-white rounded-xl shadow-lg border border-slate-200 py-1 z-20">
                      <div className="px-4 py-2 text-xs text-slate-500 border-b border-slate-100">
                        {user?.nickname || user?.phone}
                      </div>
                      <Link href="/pricing" className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50" onClick={() => setMenuOpen(false)}>
                        <Zap className="w-4 h-4 text-amber-500" /> 充值扩容
                      </Link>
                      <button onClick={() => { logout(); setMenuOpen(false); router.push('/'); }}
                        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 hover:bg-slate-50">
                        <LogOut className="w-4 h-4" /> 退出登录
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                href="/login"
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-slate-800"
              >
                <div className="w-7 h-7 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-blue-600" />
                </div>
                <span className="hidden sm:inline">登录</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
