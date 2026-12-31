import type { Metadata } from 'next'
import './globals.css'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'A Special New Year Gift 🎆',
  description: 'A heartfelt New Year message for a special someone.',
  openGraph: {
    title: 'A Special New Year Gift 🎆',
    description: 'A heartfelt New Year message for a special someone.',
    type: 'website',
    images: [
      {
        url: '/images/Linkp.png',
        alt: 'New Year Gift',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'A Special New Year Gift 🎆',
    description: 'A heartfelt New Year message for a special someone.',
    images: ['/images/Linkp.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Nunito:wght@300;400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}
