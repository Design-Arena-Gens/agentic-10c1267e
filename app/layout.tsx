import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '../components/ThemeProvider'
import { Navbar } from '../components/Navbar'
import { Footer } from '../components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'ML Engineer Portfolio',
    template: '%s ? ML Engineer Portfolio'
  },
  description: 'Portfolio of an ML Engineer: projects, publications, skills, and contact.',
  metadataBase: new URL('https://agentic-10c1267e.vercel.app'),
  openGraph: {
    title: 'ML Engineer Portfolio',
    description: 'Projects, publications, skills, and contact.',
    url: 'https://agentic-10c1267e.vercel.app',
    siteName: 'ML Engineer Portfolio',
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: 'ML Engineer Portfolio'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@ml_engineer',
    title: 'ML Engineer Portfolio',
    description: 'Projects, publications, skills, and contact.',
    images: ['/og-card.png']
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-dvh flex flex-col">
            <Navbar />
            <main className="flex-1 container-responsive py-8 sm:py-10">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
