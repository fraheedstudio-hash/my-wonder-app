import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Wonder — سلّم أعمالك بثقة. استلم حقك أولاً.',
  description: 'نافذة استلام وتسليم آمنة للمصورين ومصممي الجرافيك. العميل يطّلع ولا يحمّل حتى يدفع.',
  keywords: ['wonder', 'تصوير', 'مصور', 'مصمم جرافيك', 'حماية ملفات', 'دفع آمن'],
  openGraph: {
    title: 'Wonder',
    description: 'نافذة استلام وتسليم آمنة للمبدعين',
    type: 'website',
    locale: 'ar_SA',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/dist/tabler-icons.min.css"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
