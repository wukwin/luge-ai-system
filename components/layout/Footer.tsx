const footerLinks = [
  { label: '案例', href: '#cases' },
  { label: '服务', href: '#pricing' },
  { label: '关于', href: '#about' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#0f0f1a]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="grid gap-8 sm:grid-cols-3">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="size-7 rounded-lg bg-gradient-to-br from-[#6366F1] to-[#EC4899] flex items-center justify-center text-white font-bold text-xs">
                L
              </div>
              <span className="text-base font-bold">昆西AI</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              让 AI Agent 为中小企业降本增效，专注自动化解决方案落地。
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold mb-3">快速导航</h3>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ICP / Copyright */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold mb-3">关于</h3>
            <p className="text-sm text-muted-foreground">
              备案号：沪ICP备XXXXXXXX号
            </p>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} 昆西AI工作室. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
