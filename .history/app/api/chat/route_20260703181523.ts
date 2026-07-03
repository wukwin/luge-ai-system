import { NextRequest } from 'next/server'
import { getAnthropic } from '@/lib/anthropic'

const SYSTEM_PROMPT =
  '你是昆西AI工作室的智能顾问，专注于帮助中小企业落地AI自动化方案。用户描述他们的业务痛点，你给出简洁的AI自动化解决思路，回复控制在150字以内，语气专业亲切，结尾引导用户联系获取定制方案。'

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    if (!messages || !Array.isArray(messages)) {
      return Response.json({ error: 'Invalid messages' }, { status: 400 })
    }

    const response = await fetch(
      'https://api.moonshot.cn/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.MOONSHOT_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'kimi-k2.6',
          messages: [
            {
              role: 'system',
              content:
                SYSTEM_PROMPT,
            },
            ...messages,
          ],
          temperature: 0.7,
        }),
      }
    )

    const data = await response.json()

    const reply =
      data.choices?.[0]?.message?.content || '暂无回复'

    return Response.json({ reply })
  } catch (error) {
    console.error('Chat API error:', error)
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
