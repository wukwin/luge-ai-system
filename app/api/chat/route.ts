import { NextRequest } from 'next/server'
import { getAnthropic } from '@/lib/anthropic'

const SYSTEM_PROMPT =
  '你是陆哥AI工作室的智能顾问，专注于帮助中小企业落地AI自动化方案。用户描述他们的业务痛点，你给出简洁的AI自动化解决思路，回复控制在150字以内，语气专业亲切，结尾引导用户联系获取定制方案。'

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return Response.json({ error: 'Invalid messages' }, { status: 400 })
    }

    const anthropic = getAnthropic()
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages,
    })

    const reply =
      response.content.find((block) => block.type === 'text')?.text || ''

    return Response.json({ reply })
  } catch (error) {
    console.error('Chat API error:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
