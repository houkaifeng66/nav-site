import type { Metadata } from 'next'
import { siteConfig } from '@/lib/config'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

export const metadata: Metadata = {
  title: `${siteConfig.name} — 找软件、找工具、找配置`,
  description: siteConfig.description,
  keywords: ['软件下载', 'GitHub精选', '在线工具', 'AI工具', '硬件配置', '装机推荐'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN" className="dark">
      <body className="min-h-screen bg-gh-dark text-gh-text antialiased">
        <Navbar />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
