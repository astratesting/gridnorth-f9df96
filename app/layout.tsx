import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Space_Grotesk, JetBrains_Mono } from 'next/font/google'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'GridNorth | AI Stock Predictor for Retail Traders',
  description: 'AI-powered stock predictions with plain English explanations. Get actionable signals before the market moves.',
  keywords: ['AI stock predictor', 'stock predictions', 'trading AI', 'retail traders', 'explainable AI'],
  authors: [{ name: 'GridNorth' }],
  robots: 'index, follow',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-ink-black text-gray-100 antialiased">
        {children}
      </body>
    </html>
  )
}
