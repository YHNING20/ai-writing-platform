'use client';

import Navbar from '@/components/layout/Navbar';
import { useUser } from '@/providers/UserProvider';
import { Check, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const plans = [
  {
    name: '免费版',
    price: '0',
    desc: '新用户体验',
    words: '3万字',
    features: ['AI辅助创作', '盐选体短篇生成', '润色优化', '查看投稿渠道', '字数用完即止'],
    btn: '当前方案',
    btnStyle: 'bg-slate-100 text-slate-600',
    active: true,
    quota: 30000,
  },
  {
    name: '十万字包',
    price: '9.9',
    desc: '一次性',
    words: '10万字',
    features: ['10万生成字数', '不限使用时间', '盐选体短篇生成', '润色+分段生成', '适合轻度用户'],
    btn: '立即开通',
    btnStyle: 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-md shadow-green-200 hover:from-green-600 hover:to-green-700',
    active: false,
    quota: 100000,
  },
  {
    name: '月度会员',
    price: '19.9',
    desc: '月',
    words: '不限次数',
    features: ['全部免费版功能', '不限制生成次数', '优先使用最新模型', '专属写作模板', '过稿技巧专栏'],
    btn: '立即开通',
    btnStyle: 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-200 hover:from-blue-700 hover:to-blue-800',
    active: false,
    quota: 999999,
  },
  {
    name: '季度会员',
    price: '49.9',
    desc: '季',
    words: '不限次数',
    features: ['全部月度会员功能', '平均每月仅16.6元', '专属客服优先响应', '作品优先推荐给工作室'],
    btn: '立即开通',
    btnStyle: 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md shadow-purple-200 hover:from-purple-700 hover:to-blue-700',
    active: false,
    quota: 999999,
  },
];

export default function PricingPage() {
  const { isLoggedIn, remainingQuota, resetQuota } = useUser();

  const handlePay = (planName: string, quota: number) => {
    if (confirm(`模拟支付：${planName} ¥${plans.find(p=>p.name===planName)?.price}\n\n点击确定模拟支付成功。`)) {
      resetQuota(quota);
      alert(`支付成功！额度已重置为${quota >= 999999 ? '不限' : Math.floor(quota/10000)+'万'}字。`);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-extrabold text-slate-900">升级会员</h1>
            <p className="mt-3 text-lg text-slate-500">
              {isLoggedIn ? `当前剩余额度：${Math.floor(remainingQuota / 1000)}k 字` : '新用户注册即享3万字免费额度'}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 mb-12">
            {plans.map((plan) => (
              <div key={plan.name} className={`bg-white rounded-2xl border-2 p-6 ${plan.name === '十万字包' ? 'border-green-300 shadow-lg' : 'border-slate-200'}`}>
                {plan.name === '十万字包' && (
                  <div className="text-center -mt-9 mb-2">
                    <span className="inline-block px-4 py-1 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold rounded-full">推荐</span>
                  </div>
                )}
                <h3 className="text-lg font-bold text-slate-900 mb-1">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-extrabold text-slate-900">¥{plan.price}</span>
                  <span className="text-sm text-slate-400">/{plan.desc}</span>
                </div>
                <div className="flex items-center gap-1.5 mb-4 text-sm">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span className="font-semibold text-amber-600">{plan.words}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-600">
                      <Check className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => plan.price !== '0' ? handlePay(plan.name, plan.quota) : null}
                  className={`w-full py-3 rounded-xl text-sm font-semibold transition-all ${plan.btnStyle}`}>
                  {plan.btn}
                </button>
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-slate-400 mb-6">
              支付由 PayJS 处理，支持微信/支付宝。购买后额度即时生效。
            </p>
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium">
              <ArrowRight className="w-4 h-4" /> 返回首页
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
