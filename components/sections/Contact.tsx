'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

export default function Contact() {
  const [form, setForm] = useState({ name: '', wechat: '', business: '' })
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  if (!form.name.trim() || !form.wechat.trim()) return

  setSubmitting(true)
  try {
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    
    const data = await res.json()
    console.log('API response:', res.status, data)  // 加这行
    
    if (res.ok) {
      setSuccess(true)
      setForm({ name: '', wechat: '', business: '' })
    } else {
       console.log('提交失败：' + JSON.stringify(data))  // 加这行
    }
  } catch (err) {
    console.error('fetch error:', err)  // 改这行
     console.log('网络错误：' + err)           // 加这行
  } finally {
    setSubmitting(false)
  }
}

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#6366F1]/20 via-[#6366F1]/5 to-[#EC4899]/10" />

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            免费咨询
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            留下联系方式，我们将在 24 小时内为你提供初步方案
          </p>
        </div>

        {success ? (
          <div className="bg-[#1a1a2e]/80 backdrop-blur-sm border border-green-500/30 rounded-2xl p-12 text-center space-y-4">
            <div className="size-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
              <svg className="size-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-xl font-bold">提交成功！</h3>
            <p className="text-sm text-muted-foreground">
              感谢你的信任，我们会在 24 小时内与你联系。
            </p>
            <Button
              onClick={() => setSuccess(false)}
              variant="outline"
              className="border-white/20 text-white hover:bg-white/5 cursor-pointer"
            >
              重新填写
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-[#1a1a2e]/80 backdrop-blur-sm border border-white/10 rounded-2xl p-8 space-y-6"
          >
            <div className="space-y-2">
              <label className="text-sm font-medium">姓名 *</label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="怎么称呼你？"
                required
                className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground focus:border-[#6366F1]/50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">微信号 *</label>
              <Input
                value={form.wechat}
                onChange={(e) => setForm({ ...form, wechat: e.target.value })}
                placeholder="用于联系你"
                required
                className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground focus:border-[#6366F1]/50"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">业务描述</label>
              <Textarea
                value={form.business}
                onChange={(e) => setForm({ ...form, business: e.target.value })}
                placeholder="简单描述你的业务场景和需求..."
                rows={4}
                className="bg-black/40 border-white/10 text-white placeholder:text-muted-foreground focus:border-[#6366F1]/50"
              />
            </div>

            <Button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#6366F1] hover:bg-[#5558e6] text-white py-6 cursor-pointer disabled:opacity-50"
            >
              {submitting ? '提交中...' : '立即提交'}
            </Button>
          </form>
        )}
      </div>
    </section>
  )
}
