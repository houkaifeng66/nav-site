'use client'

import React from 'react'
import Link from 'next/link'
import { Monitor, Mail, MessageCircle, Music } from 'lucide-react'
import { CATEGORIES } from '@/constants/index'
import { siteConfig } from '@/lib/config'

export const Footer = () => {
  return (
    <footer className="border-t border-gh-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gh-accent/10 flex items-center justify-center border border-gh-accent/20">
                <Monitor className="w-5 h-5 text-gh-accent" />
              </div>
              <span className="font-sora font-semibold text-lg text-gh-text">
                {siteConfig.name}
              </span>
            </div>
            <p className="text-sm text-gh-muted leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-1.5 text-sm text-gh-muted hover:text-gh-accent transition-colors"
              >
                <Mail className="w-4 h-4" />
                邮箱
              </a>
              <span className="text-gh-border">|</span>
              <span className="flex items-center gap-1.5 text-sm text-gh-muted">
                <MessageCircle className="w-4 h-4" />
                {siteConfig.wechat}
              </span>
              <span className="text-gh-border">|</span>
              <span className="flex items-center gap-1.5 text-sm text-gh-muted">
                <Music className="w-4 h-4" />
                {siteConfig.douyin}
              </span>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-sora font-semibold text-sm text-gh-text mb-4 uppercase tracking-wider">
              分类导航
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="text-sm text-gh-muted hover:text-gh-accent transition-colors"
                >
                  {cat.icon} {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sora font-semibold text-sm text-gh-text mb-4 uppercase tracking-wider">
              快速链接
            </h3>
            <div className="space-y-2">
              <Link href="/pc-build" className="block text-sm text-gh-muted hover:text-gh-accent transition-colors">
                配置单推荐
              </Link>
              <Link href="/submit" className="block text-sm text-gh-muted hover:text-gh-accent transition-colors">
                工具投稿
              </Link>
              <Link href="/contact" className="block text-sm text-gh-muted hover:text-gh-accent transition-colors">
                联系我们
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-gh-border mt-8 pt-8 text-center text-sm text-gh-muted">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer