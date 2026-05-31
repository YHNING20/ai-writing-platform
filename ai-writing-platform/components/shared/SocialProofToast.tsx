'use client';

import { useState, useEffect } from 'react';
import { useNotifications } from '@/providers/NotificationProvider';
import { X, CheckCircle2 } from 'lucide-react';
import { Notification } from '@/lib/types';

export default function SocialProofToast() {
  const { latestNotification } = useNotifications();
  const [visibleQueue, setVisibleQueue] = useState<(Notification & { fadeOut: boolean })[]>([]);

  useEffect(() => {
    if (!latestNotification) return;
    const item = { ...latestNotification, fadeOut: false };
    setVisibleQueue((prev) => [...prev.slice(-2), item]);

    const fadeTimer = setTimeout(() => {
      setVisibleQueue((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, fadeOut: true } : n))
      );
    }, 4500);

    const removeTimer = setTimeout(() => {
      setVisibleQueue((prev) => prev.filter((n) => n.id !== item.id));
    }, 5000);

    return () => { clearTimeout(fadeTimer); clearTimeout(removeTimer); };
  }, [latestNotification]);

  const remove = (id: string) => {
    setVisibleQueue((prev) => prev.filter((n) => n.id !== id));
  };

  if (visibleQueue.length === 0) return null;

  return (
    <div className="fixed bottom-20 left-4 z-50 flex flex-col-reverse gap-2 pointer-events-none">
      {visibleQueue.map((item) => (
        <div
          key={item.id}
          className={`pointer-events-auto flex items-center gap-2.5 bg-white border border-green-200 rounded-xl px-4 py-3 shadow-lg shadow-green-100/50 max-w-sm transition-all duration-300 ${
            item.fadeOut ? 'opacity-0 translate-x-2' : 'opacity-100 translate-x-0 animate-slide-up'
          }`}
        >
          <div className="relative shrink-0">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            <span className="absolute top-0 right-0 w-2 h-2 bg-green-500 rounded-full animate-pulse-dot" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm text-slate-700 truncate">
              <span className="font-medium text-slate-900">{item.userName}</span>
              {` 刚刚向 ${item.studioName} 投稿了《${item.workTitle}》`}
            </p>
          </div>
          <button onClick={() => remove(item.id)} className="shrink-0 text-slate-400 hover:text-slate-600">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
