import { redirect } from 'next/navigation'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'A Special New Year Gift 🎆',
    description: 'A heartfelt New Year message for a special someone.',
  }
}

export default function GiftPage() {
  redirect('/')
}
