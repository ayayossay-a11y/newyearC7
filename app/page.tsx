import giftData from '@/lib/giftData'
import GiftClient from '@/components/GiftClient'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'A Special New Year Gift 🎆',
  description: 'A heartfelt New Year message for a special someone.',
}

export default function Home() {
  return <GiftClient data={giftData} />
}
