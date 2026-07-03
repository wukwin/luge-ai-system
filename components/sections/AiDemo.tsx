'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

const quickQuestions = [
  '我有个小电商，客服太忙怎么办',
  '我想自动整理每天的销售数据',
  '哪些业务环节最适合用AI替代',
]

export default function AiDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '你好！我是昆西AI工作室的智能顾问 👋\n\n告诉我你的业务痛点，我来帮你分析如何用 AI Agent 实现自动化！',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [displayedContent, setDisplayedContent] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, displayedContent])

  const typeReply = (fullText: string) => {
    setIsTyping(true)
    setDisplayedContent('')
    let i = 0
    const interval = setInterval(() => {
      i++
      setDisplayedContent(fullText.slice(0, i))
      if (i >= fullText.length) {
        clearInterval(interval)
        setIsTyping(false)
      }
    }, 20)
  }

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return

    const userMsg: Message = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      })

      const data = await res.json()

      if (data.reply) {
        const assistantMsg: Message = { role: 'assistant', content: data.reply }
        setMessages((prev) => [...prev, assistantMsg])
        typeReply(data.reply)
      } else {
        const errorMsg: Message = {
          role: 'assistant',
          content: '抱歉，我现在暂时无法回应，请稍后再试。',
        }
        setMessages((prev) => [...prev, errorMsg])
        typeReply(errorMsg.content)
      }
    } catch {
      const errorMsg: Message = {
        role: 'assistant',
        content: '连接出错，请检查网络后重试。',
      }
      setMessages((prev) => [...prev, errorMsg])
      typeReply(errorMsg.content)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="aidemo" className="relative py-20 sm:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#6366F1]/5 via-transparent to-[#EC4899]/5" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            现在就试试 AI 能做什么
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            输入你的业务场景，看看 AI Agent 能怎么帮你
          </p>
        </div>

        {/* Chat container */}
        <div className="bg-[#1a1a2e]/80 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden">
          {/* Messages */}
          <div className="h-[400px] overflow-y-auto p-4 sm:p-6 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#6366F1] text-white rounded-tr-sm'
                      : 'bg-black/40 text-foreground rounded-tl-sm'
                  }`}
                >
                  {i === messages.length - 1 &&
                  msg.role === 'assistant' &&
                  isTyping &&
                  messages[messages.length - 1] === msg
                    ? displayedContent
                    : msg.content}
                  {i === messages.length - 1 &&
                    msg.role === 'assistant' &&
                    isTyping &&
                    messages[messages.length - 1] === msg && (
                      <span className="typing-cursor" />
                    )}
                </div>
              </div>
            ))}

            {/* Loading dots */}
            {loading && !isTyping && (
              <div className="flex justify-start">
                <div className="bg-black/40 rounded-2xl rounded-tl-sm px-5 py-4">
                  <div className="flex gap-1.5">
                    <span className="size-2 rounded-full bg-muted-foreground animate-bounce" />
                    <span className="size-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.15s]" />
                    <span className="size-2 rounded-full bg-muted-foreground animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick questions */}
          <div className="px-4 sm:px-6 pb-3 flex flex-wrap gap-2">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                disabled={loading}
                className="px-3 py-1.5 text-xs rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:text-white hover:border-[#6366F1]/40 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-white/10 p-4 sm:p-6">
            <form
              onSubmit={(e) => {
                e.preventDefault()
                sendMessage(input)
              }}
              className="flex gap-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="描述你的业务场景..."
                disabled={loading}
                className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-muted-foreground focus:outline-none focus:border-[#6366F1]/50 transition-colors disabled:opacity-50"
              />
              <Button
                type="submit"
                disabled={loading || !input.trim()}
                className="bg-[#6366F1] hover:bg-[#5558e6] text-white px-6 py-3 h-auto cursor-pointer disabled:opacity-50"
              >
                发送
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
