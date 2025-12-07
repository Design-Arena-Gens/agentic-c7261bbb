import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'दादी और बर्फ़ का घर - Dadi aur Barf ka Ghar',
  description: 'राजस्थान में दादी और बंदर की मज़ेदार कहानी',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body>{children}</body>
    </html>
  )
}
