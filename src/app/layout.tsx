import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Plab Data Query',
  description: 'Plab Playground 데이터 쿼리 & 분석',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="bg-gray-950 text-gray-100 min-h-screen">{children}</body>
    </html>
  )
}
