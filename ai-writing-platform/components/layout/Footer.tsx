import Link from 'next/link';
import { Sparkles } from 'lucide-react';

const footerSections = [
  {
    title: '创作',
    links: [
      { href: '/workspace', label: '模板中心' },
      { href: '/workspace', label: '开始创作' },
    ],
  },
  {
    title: '投稿',
    links: [
      { href: '/contribution', label: '工作室渠道' },
      { href: '/dashboard', label: '我的工作台' },
    ],
  },
  {
    title: '关于',
    links: [
      { href: '#', label: '帮助中心' },
      { href: '#', label: '用户协议' },
      { href: '#', label: '隐私政策' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                阅创AI<span className="text-blue-400">写作</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              模板驱动 · AI辅助
              <br />
              短篇创作 · 剧本生成
              <br />
              直投工作室 · 过稿立结
            </p>
          </div>

          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-sm text-slate-400 hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">&copy; 2026 郑州阅创科技有限公司 版权所有</p>
          <p className="text-sm text-slate-500">豫ICP备XXXXXXXX号</p>
        </div>
      </div>
    </footer>
  );
}
