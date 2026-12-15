'use client'

import { useEffect, useState } from 'react'
import { campaignParams } from '@/app/lib/social'
import { captureEvent } from '@/app/lib/analytics'

type Props = {
  href: string
  children: React.ReactNode
  className?: string
  label?: string
}

export function SocialLink({ href, children, className, label }: Props) {
  const [campaign, setCampaign] = useState('')
  useEffect(() => {
    setCampaign(campaignParams(window.location.search).toString())
  }, [])
  const suffix = campaign && href.startsWith('/') ? (href.includes('?') ? '&' : '?') + campaign : ''

  return (
    <a href={href + suffix} className={className} aria-label={label}
      onClick={() => captureEvent('social_link_clicked', {
        path: window.location.pathname,
        destination: href,
        ...Object.fromEntries(campaignParams(window.location.search)),
      })}>
      {children}
    </a>
  )
}
