import type { Metadata } from 'next'
import { Geist, Instrument_Serif } from 'next/font/google'
import type { ReactNode } from 'react'

import { Header } from '@/components/layout/Header'
import './globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', weight: ['400', '500'] })
const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument-serif',
  weight: '400',
})

export const metadata: Metadata = {
  title: { default: 'Second Take', template: '%s | Second Take' },
  description: 'Film reviews, thoughtfully scored.',
}

export default function FrontendLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${instrumentSerif.variable}`}>
      <body className="min-h-screen font-sans">
        <Header />
        {children}
      </body>
    </html>
  )
}
