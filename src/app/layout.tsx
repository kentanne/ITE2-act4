import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '../components/ThemeContext'

export const metadata: Metadata = {
  title: 'Kent Ann Ecal - Portfolio',
  description: 'Portfolio for IT Elective 2 - web/Mobile Frontend Development',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="transition-colors duration-300">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}