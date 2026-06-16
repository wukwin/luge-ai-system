import { NextRequest } from 'next/server'
import { getSupabase } from '@/lib/supabase'

export async function POST(req: NextRequest) {
  try {
    const { name, wechat, business } = await req.json()

    if (!name || !wechat) {
      return Response.json({ error: 'Name and WeChat are required' }, { status: 400 })
    }

    const supabase = getSupabase()
    const { error } = await supabase.from('leads').insert([
      {
        name,
        wechat,
        business: business || null,
      } as never,
    ])

    if (error) {
      console.error('Supabase insert error:', error)
      return Response.json({ error: 'Failed to save lead' }, { status: 500 })
    }

    return Response.json({ success: true })
  } catch (error) {
    console.error('Leads API error:', error)
    return Response.json({ error: 'Internal server error' }, { status: 500 })
  }
}
