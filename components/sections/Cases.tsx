const cases = [
  {
    tag: '电商',
    problem: '客服咨询量大，人工成本高，夜间无人值守',
    solution: '部署 AI 客服 Agent，自动解答订单查询、退换货流程，7×24小时在线',
    result: '客服成本降低 60%',
    resultNum: '60%',
    color: '#6366F1',
  },
  {
    tag: '销售',
    problem: '销售线索跟进不及时，漏单率高达 30%',
    solution: 'AI 销售助手自动跟进线索、发送提醒、记录沟通进度，智能分配优先级',
    result: '转化率提升 45%',
    resultNum: '45%',
    color: '#EC4899',
  },
  {
    tag: '运营',
    problem: '每日多平台数据导出整理，耗时 3 小时以上',
    solution: 'AI 数据助手自动采集多平台数据，生成可视化报表，定时推送',
    result: '效率提升 80%',
    resultNum: '80%',
    color: '#6366F1',
  },
]

export default function Cases() {
  return (
    <section id="cases" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            我们用 AI Agent 这样解决
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            真实客户案例，用数据说话
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cases.map((item, i) => (
            <div
              key={i}
              className="group relative bg-[#1a1a2e] border border-white/5 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:border-white/10"
            >
              {/* Tag */}
              <span
                className="inline-block px-3 py-1 rounded-full text-xs font-medium mb-5"
                style={{
                  backgroundColor: `${item.color}15`,
                  color: item.color,
                  borderColor: `${item.color}30`,
                  borderWidth: 1,
                }}
              >
                {item.tag}
              </span>

              {/* Problem */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">问题</h3>
                <p className="text-sm leading-relaxed">{item.problem}</p>
              </div>

              {/* Solution */}
              <div className="mb-4">
                <h3 className="text-sm font-semibold text-muted-foreground mb-2">方案</h3>
                <p className="text-sm leading-relaxed">{item.solution}</p>
              </div>

              {/* Result */}
              <div className="pt-4 border-t border-white/5">
                <p className="text-xs text-muted-foreground mb-1">效果</p>
                <p
                  className="text-2xl font-bold"
                  style={{ color: item.color }}
                >
                  {item.result}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
