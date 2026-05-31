import { Suspense } from 'react';
import CreationWizard from '@/components/workspace/CreationWizard';

export default function WorkspacePage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center h-[calc(100vh-64px)]">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-sm text-slate-400">加载创作中心...</p>
        </div>
      </div>
    }>
      <CreationWizard />
    </Suspense>
  );
}
