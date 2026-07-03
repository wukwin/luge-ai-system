const skills = [
  'Next.js', 'Python', 'LangChain', 'RAG', 'Agent开发',
]

const stats = [
  { label: '服务企业', value: '50+' },
  { label: '自动化项目', value: '80+' },
  { label: '客户满意度', value: '98%' },
]

export default function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">关于我们</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-4xl mx-auto">
          {/* Left: Avatar card */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="size-28 rounded-full bg-gradient-to-br from-[#6366F1] to-[#EC4899] p-1 mb-6">
              <div className="size-full rounded-full bg-[#1a1a2e] flex items-center justify-center">
                <span className="text-3xl font-bold bg-gradient-to-br from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent">
                  陆
                </span>
              </div>
            </div>
            <h3 className="text-xl font-bold mb-1">昆西</h3>
            <p className="text-sm text-muted-foreground">
              AI 自动化工程师 · 帮助中小企业用 AI 降本增效
            </p>
          </div>

          {/* Right: Details */}
          <div className="space-y-6">
            {/* Skills */}
            <div>
              <h4 className="text-sm font-semibold text-muted-foreground mb-3">技术栈</h4>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 text-xs rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Bio */}
            <p className="text-sm text-muted-foreground leading-relaxed">
              我们是一支专注于 AI Agent 落地的技术团队。坚信 AI 不是遥不可及的概念，
              而是当下就能帮企业省钱、增效的实在工具。从客服自动化到数据整理，
              用最合适的技术解决最实际的业务问题。
            </p>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold bg-gradient-to-r from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
