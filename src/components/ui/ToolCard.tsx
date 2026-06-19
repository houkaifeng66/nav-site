'use client'

import React from 'react'
import { ArrowUpRight, Flame, Star, Sparkles } from 'lucide-react'
import { ITool } from '@/types/index'
import { TagBadge } from './TagBadge'
import { getFaviconUrl } from '@/lib/utils'

interface IToolCardProps {
  tool: ITool
}

export const ToolCard = ({ tool }: IToolCardProps) => {
  const faviconUrl = tool.icon_url || getFaviconUrl(tool.url)

  return (
    <a
      href={tool.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-hover-border group block bg-gh-card rounded-xl border border-gh-border p-5 hover:border-gh-border/80"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="relative flex-shrink-0">
          <img
            src={faviconUrl}
            alt={`${tool.name} 图标`}
            className="w-10 h-10 rounded-lg bg-gh-dark border border-gh-border object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.style.display = 'none'
              const fallback = target.nextElementSibling as HTMLDivElement
              if (fallback) fallback.style.display = 'flex'
            }}
          />
          <div
            className="w-10 h-10 rounded-lg bg-gh-dark border border-gh-border items-center justify-center text-sm font-bold text-gh-accent hidden"
          >
            {tool.name.charAt(0).toUpperCase()}
          </div>

          {/* Status badges */}
          <div className="absolute -top-1.5 -right-1.5 flex flex-col gap-1">
            {tool.is_hot && (
              <div className="w-5 h-5 rounded-full bg-gh-hot/20 border border-gh-hot/30 flex items-center justify-center">
                <Flame className="w-3 h-3 text-gh-hot" />
              </div>
            )}
            {tool.is_featured && !tool.is_hot && (
              <div className="w-5 h-5 rounded-full bg-gh-featured/20 border border-gh-featured/30 flex items-center justify-center">
                <Star className="w-3 h-3 text-gh-featured" />
              </div>
            )}
            {tool.is_new && !tool.is_hot && !tool.is_featured && (
              <div className="w-5 h-5 rounded-full bg-gh-accent/20 border border-gh-accent/30 flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-gh-accent" />
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-sora font-semibold text-sm text-gh-text group-hover:text-gh-accent transition-colors truncate">
              {tool.name}
            </h3>
            <ArrowUpRight className="w-3.5 h-3.5 text-gh-muted opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
          </div>
          <p className="text-xs text-gh-muted mt-1 line-clamp-2 leading-relaxed">
            {tool.description}
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {tool.tags?.slice(0, 3).map((tag) => (
              <TagBadge key={tag} tag={tag} />
            ))}
          </div>
        </div>
      </div>
    </a>
  )
}

export default ToolCard
