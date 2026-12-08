import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '永昌華韻非遺文化館 | Yongchang Huayun ICH Center',
  description:
    '永昌華韻非遺文化館以川劇變臉、長嘴壺茶藝等傳統藝術為特色，透過舞臺演出、校園教育、社區活動與國際交流，傳播中華優秀傳統文化。',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  )
}
