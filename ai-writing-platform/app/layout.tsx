import type { Metadata } from 'next';
import './globals.css';
import NotificationProvider from '@/providers/NotificationProvider';
import UserProvider from '@/providers/UserProvider';

export const metadata: Metadata = {
  title: '阅创AI写作｜AI创作过稿立结：短故事投稿、小说生成、短剧创作平台',
  description:
    '阅创AI写作是面向小说、短剧、短故事的智能创作平台。提供从创意到大纲、章节完稿并投稿的一站式工作流。新用户免费3万字额度。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen flex flex-col bg-white text-slate-800 antialiased">
        <UserProvider>
          <NotificationProvider>
            {children}
          </NotificationProvider>
        </UserProvider>
      </body>
    </html>
  );
}
