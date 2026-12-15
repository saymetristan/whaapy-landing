import type { Viewport } from 'next'
import './social.css'

export const viewport: Viewport = { themeColor: '#341982' }

export default function SocialLayout({ children }: { children: React.ReactNode }) {
  return <div className="telar">{children}</div>
}
