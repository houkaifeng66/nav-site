'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Menu, X, Monitor } from 'lucide-react'
import { SearchBar } from '@/components/ui/SearchBar'
import { CATEGORIES } from '@/constants/index'
import { siteConfig } from '@/lib/config'

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'glass border-b border-gh-border/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gh-accent/10 flex items-center justify-center border border-gh-accent/20 group-hover:border-gh-accent/40 transition-colors">
                <Monitor className="w-5 h-5 text-gh-accent" />
              </div>
              <span className="font-sora font-semibold text-lg text-gh-text">
                {siteConfig.name}
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="px-3 py-1.5 rounded-lg text-sm text-gh-muted hover:text-gh-text hover:bg-gh-card/50 transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-lg text-gh-muted hover:text-gh-text hover:bg-gh-card/50 transition-colors"
                aria-label="搜索"
              >
                <Search className="w-5 h-5" />
              </button>

              <Link
                href="/submit"
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gh-accent/10 text-gh-accent text-sm font-medium border border-gh-accent/20 hover:bg-gh-accent/20 hover:border-gh-accent/40 transition-colors"
              >
                投稿
              </Link>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-gh-muted hover:text-gh-text hover:bg-gh-card/50 transition-colors"
                aria-label="菜单"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden glass border-t border-gh-border/50">
            <div className="px-4 py-3 space-y-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gh-muted hover:text-gh-text hover:bg-gh-card/50 transition-colors"
                >
                  <span className="text-base">{cat.icon}</span>
                  {cat.name}
                </Link>
              ))}
              <Link
                href="/submit"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gh-accent hover:bg-gh-accent/10 transition-colors"
              >
                工具投稿
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 z-[60] bg-gh-dark/80 backdrop-blur-sm flex items-start justify-center pt-32">
          <div className="w-full max-w-2xl mx-4">
            <SearchBar
              autoFocus
              onClose={() => setIsSearchOpen(false)}
              onSelect={() => setIsSearchOpen(false)}
            />
            <button
              onClick={() => setIsSearchOpen(false)}
              className="mt-4 mx-auto block text-sm text-gh-muted hover:text-gh-text transition-colors"
            >
              按 ESC 关闭
            </button>
          </div>
        </div>
      )}
    </>
  )
}

export default Navbar
