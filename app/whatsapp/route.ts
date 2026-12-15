import { NextResponse } from 'next/server'
import { whatsappUrl } from '@/app/lib/social'

export function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const value = params.get('clientes')
  const count = value && /^[1-9]\d{0,3}$/.test(value) ? Number(value) : undefined
  return NextResponse.redirect(whatsappUrl(count, params.get('utm_source')), {
    status: 307,
    headers: { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
  })
}
