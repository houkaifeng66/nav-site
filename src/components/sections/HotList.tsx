'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowUpRight, Flame, TrendingUp } from 'lucide-react'
import { ITool } from '@/types/index'
import { getFaviconUrl } from '@/lib/utils'

interface IHotListProps {
  tools: ITool[]
}

export const HotList = ({ tools }: IHotListProps) => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gh-hot/10 border border-gh-hot/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-gh-hot" />
            </div>
            <div>
              <h2 className="font-sora font-semibold text-xl text-gh-text">今日热榜</h2>
              <p className="text-xs text-gh-muted mt-0.5">每周精选热门工具</p>
            </div>
          </div>
          <Link
            href="/category/software"
            className="flex items-center gap-1 text-sm text-gh-accent hover:text-gh-accent/80 transition-colors"
          >
            查看全部
            <TrendingUp className="w-4 h-4" />
          </Link>
        </div>

        {/* Hot list items */}
        <div className="space-y-3">
          {tools.slice(0, 5).map((tool, index) => (
            <a
              key={tool.id}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 p-4 bg-gh-card rounded-xl border border-gh-border hover:border-gh-hot/30 transition-all duration-300 hover:shadow-lg hover:shadow-gh-hot/5"
            >
              {/* Rank number with decorative background */}
              <div className="relative w-14 h-14 flex-shrink-0 flex items-center justify-center">
                <span
                  className={`absolute font-sora font-bold text-4xl select-none ${
                    index < 3
                      ? 'text-gh-hot/10'
                      : 'text-gh-muted/10'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`relative font-sora font-bold text-lg z-10 ${
                    index < 3 ? 'text-gh-hot' : 'text-gh-muted'
                  }`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              {/* Icon */}
              <img
                src={tool.icon_url || getFaviconUrl(tool.url)}
                alt=""
                className="w-10 h-10 rounded-lg bg-gh-dark border border-gh-border object-cover flex-shrink-0"
              />

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-sora font-semibold text-sm text-gh-text group-hover:text-gh-hot transition-colors truncate">
                    {tool.name}
                  </h3>
                  <ArrowUpRight className="w-3.5 h-3.5 text-gh-muted opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                </div>
                <p className="text-xs text-gh-muted mt-0.5 truncate">
                  {tool.description}
                </p>
              </div>

              {/* Category tag */}
              <span className="hidden sm:flex px-2.5 py-1 rounded-full bg-gh-dark border border-gh-border text-xs text-gh-muted flex-shrink-0">
                {tool.category === 'software' && '软件'}
                {tool.category === 'github' && 'GitHub'}
                {tool.category === 'tools' && '工具'}
                {tool.category === 'ai' && 'AI'}
                {tool.category === 'hardware' && '硬件'}
                {tool.category === 'system' && '系统'}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HotList