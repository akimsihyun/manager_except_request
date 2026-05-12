import { NextRequest, NextResponse } from 'next/server'

const PLAB_API_BASE = 'https://vibe.techin.pe.kr'

export async function POST(request: NextRequest) {
  const apiKey = process.env.PLAB_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 })
  }

  const body = await request.json()
  if (!body.query || typeof body.query !== 'string') {
    return NextResponse.json({ error: 'query field is required' }, { status: 400 })
  }

  const res = await fetch(`${PLAB_API_BASE}/api/query`, {
    method: 'POST',
    headers: {
      'X-API-Key': apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query: body.query, params: body.params ?? [] }),
  })

  const data = await res.json()
  return NextResponse.json(data, { status: res.status })
}
