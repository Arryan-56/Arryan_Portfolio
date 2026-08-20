import type { Metadata } from 'next'
import { Space_Grotesk, IBM_Plex_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CodeBackground from '@/components/sections/CodeBackground'
import Chatbot from '@/components/ui/Chatbot'

const spaceGrotesk = Space_Grotesk({ 
  subsets: ['latin'],
  variable: '--font-space',
})

const ibmPlex = IBM_Plex_Sans({
  weight: ['300', '400', '500', '600'],
  subsets: ['latin'],
  variable: '--font-ibm',
})

export const metadata: Metadata = {
  title: 'Arryan Muhammad | Aspiring AI/ML Engineer',
  description: 'Portfolio of Arryan Muhammad, Aspiring AI/ML Engineer and BS Artificial Intelligence student. Exploring the possibilities of artificial intelligence through intelligent systems, machine learning, and purposeful software.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${ibmPlex.variable}`}>
      <body>
        <CodeBackground />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Chatbot />
      </body>
    </html>
  )
}
