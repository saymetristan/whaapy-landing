import Image from 'next/image'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { SocialLink } from './Link'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <SocialLink href={light ? '/' : '/hola'} className="tl-logo" label={light ? 'Sitio de whaapy' : 'Inicio de whaapy en redes'}>
      <Image src={light ? '/telar/whaapy-logo-sobre-morado.svg' : '/telar/whaapy-logo.svg'}
        width={154} height={39} alt="whaapy" priority unoptimized />
    </SocialLink>
  )
}

export function Header() {
  return (
    <header className="tl-header tl-wrap">
      <Logo />
      <SocialLink href="/hola"><ArrowLeft size={17} /> Todos los enlaces</SocialLink>
    </header>
  )
}

export function WhatsApp({ clients, children }: { clients?: number; children: React.ReactNode }) {
  return (
    <SocialLink className="tl-cta" href={clients ? '/whatsapp?clientes=' + clients : '/whatsapp'}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M12 1a11 11 0 1 1-5.34 20.62L1 23l1.48-5.48A11 11 0 0 1 12 1Zm0 1.9a9.1 9.1 0 0 0-7.5 14.26l-.88 3.24 3.32-.82A9.1 9.1 0 1 0 12 2.9Z" />
        <path d="M8 6.8q.9-.2 1.2.4l1 2.4q.1.4-.3.9l-.7.8q1.1 2.3 3.7 3.3l1.1-1.3q.3-.3.8-.1l2.5 1.2q.3.2.2.9c-.2 1.6-1.8 2.4-3.3 2-3.2-.8-6.3-3.3-7.5-6.5q-.9-2.4 1.3-4Z"/>
      </svg>
      {children} <ArrowUpRight size={21} />
    </SocialLink>
  )
}

// Sarga: two horizontal cells, one vertical, offset one cell per row.
export function Weave() {
  return (
    <svg className="tl-weave" viewBox="0 0 1200 500" aria-hidden="true">
      {Array.from({ length: 5 }, (_, row) =>
        Array.from({ length: 5 }, (_, column) => {
          const x = 300 * (column - 1) + (row % 3) * 100
          const y = 100 * row
          const scale = row === 0 ? [0, .32, .56, .7, .9][column] : row === 1 && column < 3 ? .76 : 1
          return (
            <g key={row + '-' + column}>
              <rect style={{ animationDelay: (row === 2 && column === 2 ? 680 : (row + column) * 80) + 'ms' }}
                x={x + 100 - 98 * scale} y={y + 50 - 25 * scale} width={196 * scale}
                height={50 * scale} rx={25} fill={row === 2 && column === 2 ? '#50c45a' : '#bab4fb'} />
              <rect style={{ animationDelay: ((row + column) * 80 + 40) + 'ms' }}
                x={x + 250 - 25 * scale} y={y + 50 - 48 * scale} width={50 * scale}
                height={96 * scale} rx={25} fill="#f7f5f1" />
            </g>
          )
        })
      )}
    </svg>
  )
}
