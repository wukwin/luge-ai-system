'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

const typingMessages = [
  '你好！我可以帮你自动回复客户消息，还能整理订单数据 📋',
  '已分析完成，发现3个可以自动化的环节 🎯',
  '每日报表已生成，销售数据全部汇总完毕 ✅',
]

export default function Hero() {
  const [msgIndex, setMsgIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentMsg = typingMessages[msgIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentMsg.length) {
            setCharIndex(charIndex + 1)
          } else {
            setTimeout(() => setIsDeleting(true), 2000)
          }
        } else {
          if (charIndex > 0) {
            setCharIndex(charIndex - 1)
          } else {
            setIsDeleting(false)
            setMsgIndex((msgIndex + 1) % typingMessages.length)
          }
        }
      },
      isDeleting ? 30 : 60
    )
    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, msgIndex])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Grid background */}
      <div className="absolute inset-0 hero-grid opacity-40" />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#6366F1]/5 via-transparent to-[#0f0f1a]" />

      {/* Radial glow */}
      <div className="absolute top-1/4 -left-32 size-96 rounded-full bg-[#6366F1]/10 blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 size-96 rounded-full bg-[#EC4899]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl w-full px-4 sm:px-6 py-20 sm:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#6366F1]/30 bg-[#6366F1]/10 px-4 py-1.5 text-sm text-[#6366F1]">
              <span className="size-2 rounded-full bg-[#6366F1] animate-pulse" />
              AI Agent 自动化解决方案
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
              让你的业务装上
              <span className="block bg-gradient-to-r from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent">
                AI 大脑
              </span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              帮中小企业把重复工作自动化，客服、跟单、数据整理，交给 AI 来做
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => scrollTo('contact')}
                size="lg"
                className="bg-[#6366F1] hover:bg-[#5558e6] text-white px-8 py-6 text-base cursor-pointer"
              >
                免费咨询
              </Button>
              <Button
                onClick={() => scrollTo('cases')}
                size="lg"
                variant="outline"
                className="border-white/20 text-white hover:bg-white/5 px-8 py-6 text-base cursor-pointer"
              >
                查看案例
              </Button>
            </div>
          </div>

          {/* Right: typing card */}
          <div className="hidden lg:block relative">
            <div className="relative bg-[#1a1a2e]/80 backdrop-blur-sm border border-white/10 rounded-2xl p-6 shadow-2xl">
              {/* Card header */}
              <div className="flex items-center gap-2 mb-4">
                <div className="size-3 rounded-full bg-red-500" />
                <div className="size-3 rounded-full bg-yellow-500" />
                <div className="size-3 rounded-full bg-green-500" />
                <span className="ml-2 text-xs text-muted-foreground">AI Agent 终端</span>
              </div>

              {/* Avatar row */}
              <div className="flex items-center gap-3 mb-4">
                <div className="size-10 rounded-full bg-gradient-to-br from-[#6366F1] to-[#EC4899] flex items-center justify-center text-white font-bold text-sm">
                  AI
                </div>
                <div>
                  <p className="text-sm font-medium">AI 助手</p>
                  <p className="text-xs text-muted-foreground">在线 · 即刻响应</p>
                </div>
              </div>

              {/* Typing message */}
              <div className="bg-black/30 rounded-xl p-4 min-h-[80px]">
                <p className="text-sm leading-relaxed">
                  {typingMessages[msgIndex].slice(0, charIndex)}
                  <span className="typing-cursor" />
                </p>
              </div>

              {/* Quick action hints */}
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs rounded-full bg-[#6366F1]/10 border border-[#6366F1]/20 text-[#6366F1]">
                  客服自动化
                </span>
                <span className="px-3 py-1 text-xs rounded-full bg-[#EC4899]/10 border border-[#EC4899]/20 text-[#EC4899]">
                  数据整理
                </span>
                <span className="px-3 py-1 text-xs rounded-full bg-[#6366F1]/10 border border-[#6366F1]/20 text-[#6366F1]">
                  销售跟进
                </span>
              </div>
            </div>

            {/* Floating decorative elements */}
            <div className="absolute -top-4 -right-4 size-24 rounded-full border border-[#6366F1]/20 bg-[#6366F1]/5 blur-sm" />
            <div className="absolute -bottom-4 -left-4 size-32 rounded-full border border-[#EC4899]/20 bg-[#EC4899]/5 blur-sm" />
          </div>
        </div>
      </div>
    </section>
  )
}
