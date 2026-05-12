import { NextResponse } from 'next/server'

const PLAB_API_BASE = 'https://vibe.techin.pe.kr'

export async function GET() {
  const apiKey = process.env.PLAB_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 })
  }

  const res = await fetch(`${PLAB_API_BASE}/api/tables`, {
    headers: { 'X-API-Key': apiKey },
  })

  const data = await res.json()
  return NextResponse.json(data, { status: res.status })
}
