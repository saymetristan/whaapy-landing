import type { Metadata } from 'next'

export function socialMetadata(path: string, title: string, description: string): Metadata {
  const image = '/telar/whaapy-icon-512.png'
  return {
    title, description, alternates: { canonical: path },
    icons: { icon: image, apple: image },
    openGraph: { title, description, url: path, siteName: 'whaapy', images: [image] },
    twitter: { card: 'summary', title, description, images: [image] },
  }
}
