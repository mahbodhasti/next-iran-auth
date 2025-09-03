import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Simple Client Auth (IR)',
  description: 'Client-side auth demo with Next.js App Router, Tailwind, and shadcn-style UI.',
  icons: { icon: '/favicon.ico' },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className="h-full">
      <body className="min-h-screen">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
          {children}
        </div>
      </body>
    </html>
  )
}
