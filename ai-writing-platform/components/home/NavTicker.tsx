'use client';

import { useNotifications } from '@/providers/NotificationProvider';
import { CheckCircle2 } from 'lucide-react';

export default function NavTicker() {
  const { notifications } = useNotifications();

  const tickerItems = notifications.length >= 5 ? notifications.slice(0, 8) : [
    { id: 't1', userName: '星辰大海', workTitle: '穿越千年来爱你', studioName: '清秋文化', timestamp: Date.now() },
    { id: 't2', userName: '北冥有鱼', workTitle: '暗夜追踪', studioName: '芒果文化', timestamp: Date.now() },
    { id: 't3', userName: '落笔成诗', workTitle: '总裁的替身', studioName: '热岛文化', timestamp: Date.now() },
    { id: 't4', userName: '墨染青衣', workTitle: '仙途漫漫', studioName: '跃金文化', timestamp: Date.now() },
    { id: 't5', userName: '清风明月', workTitle: '甜度超标', studioName: '九州短剧', timestamp: Date.now() },
    { id: 't6', userName: '浮生若梦', workTitle: '重生之逆袭', studioName: '云景文化', timestamp: Date.now() },
    { id: 't7', userName: '白露为霜', workTitle: '合约恋人', studioName: '清秋文化', timestamp: Date.now() },
    { id: 't8', userName: '寒江独钓', workTitle: '末世便利店', studioName: '麦芽传媒', timestamp: Date.now() },
  ];

  if (tickerItems.length === 0) return null;

  const doubled = [...tickerItems, ...tickerItems];

  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 border-b border-blue-500 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap py-2">
        {doubled.map((n, i) => (
          <span key={`${n.id}-${i}`} className="inline-flex items-center gap-1.5 text-sm text-white/95 mx-6 shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-300" />
            <span>恭喜</span>
            <span className="font-semibold text-white">{n.userName}</span>
            <span>！投稿《</span>
            <span className="font-semibold text-white">{n.workTitle}</span>
            <span>》被</span>
            <span className="font-semibold text-white">{n.studioName}</span>
            <span>录用</span>
          </span>
        ))}
      </div>
    </div>
  );
}
