const painPoints = [
  {
    icon: '💬',
    title: '客服响应慢，客户流失快',
    desc: '人工客服成本高、响应不及时，潜在客户在等待中流失，转化率上不去。',
  },
  {
    icon: '📞',
    title: '销售跟进靠人工，漏单严重',
    desc: '客户咨询多的时候根本记不过来，跟进不及时导致大量商机白白浪费。',
  },
  {
    icon: '📊',
    title: '数据整理耗时间，报表做到深夜',
    desc: '每日销售数据、客户信息靠手动整理，耗时且容易出错，影响决策效率。',
  },
]

export default function PainPoints() {
  return (
    <section id="painpoints" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            你是不是也在为这些事头疼？
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            这些看似琐碎的重复工作，正悄悄吞噬你公司的利润和增长空间
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {painPoints.map((point, i) => (
            <div
              key={i}
              className="group relative bg-[#1a1a2e] border border-white/5 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-2 hover:border-[#6366F1]/30 hover:shadow-xl hover:shadow-[#6366F1]/5"
            >
              <div className="text-4xl mb-4">{point.icon}</div>
              <h3 className="text-lg font-semibold mb-3">{point.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{point.desc}</p>

              {/* Corner glow */}
              <div className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-[#6366F1]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
