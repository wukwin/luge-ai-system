'use client'

const plans = [
  {
    name: '轻咨询',
    price: '999',
    unit: '/次',
    desc: '快速诊断，明确方向',
    features: [
      '业务需求深度诊断',
      'AI 自动化方案建议',
      '1 小时专家咨询',
      '可行性评估报告',
    ],
    highlighted: false,
  },
  {
    name: '定制开发',
    price: '5,000',
    unit: '起',
    desc: '完整交付，落地可用',
    features: [
      '完整 Agent 开发交付',
      '多平台对接集成',
      '团队使用培训',
      '30 天售后保障',
    ],
    highlighted: true,
  },
  {
    name: '长期托管',
    price: '2,000',
    unit: '/月',
    desc: '持续优化，省心省力',
    features: [
      '系统运维与监控',
      '持续迭代升级',
      '7×24 优先响应',
      '月度效果报告',
    ],
    highlighted: false,
  },
]

export default function Pricing() {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            选择适合你的合作方式
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            透明定价，按需选择，没有隐藏费用
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-[#6366F1]/10 border-2 border-[#6366F1]/40 shadow-xl shadow-[#6366F1]/10 scale-105'
                  : 'bg-[#1a1a2e] border border-white/5 hover:border-white/10'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#6366F1] to-[#EC4899] text-white text-xs font-semibold px-4 py-1 rounded-full">
                  推荐
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-1">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">¥{plan.price}</span>
                  <span className="text-sm text-muted-foreground">{plan.unit}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">{plan.desc}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <svg
                      className="size-4 mt-0.5 shrink-0 text-[#6366F1]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToContact}
                className={`w-full py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  plan.highlighted
                    ? 'bg-[#6366F1] text-white hover:bg-[#5558e6]'
                    : 'border border-white/10 text-white hover:bg-white/5'
                }`}
              >
                立即咨询
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
