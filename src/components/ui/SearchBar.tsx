'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Search, X, ArrowRight, ExternalLink } from 'lucide-react'
import { ITool } from '@/types/index'
import { searchTools } from '@/lib/queries'
import { getFaviconUrl } from '@/lib/utils'
import { TagBadge } from './TagBadge'

interface ISearchBarProps {
  autoFocus?: boolean
  onClose?: () => void
  onSelect?: () => void
}

export const SearchBar = ({ autoFocus, onClose, onSelect }: ISearchBarProps) => {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<ITool[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)
  const inputRef = useRef<HTMLInputElement>(null)
  const debounceRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus()
    }
  }, [autoFocus])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) {
        onClose()
      }
      if (results.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault()
          setSelectedIndex((prev) => (prev + 1) % results.length)
        } else if (e.key === 'ArrowUp') {
          e.preventDefault()
          setSelectedIndex((prev) => (prev - 1 + results.length) % results.length)
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
          e.preventDefault()
          const tool = results[selectedIndex]
          if (tool) {
            window.open(tool.url, '_blank')
            if (onSelect) onSelect()
          }
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [results, selectedIndex, onClose, onSelect])

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }
    setIsLoading(true)
    try {
      const data = await searchTools(searchQuery)
      setResults(data)
      setSelectedIndex(-1)
    } catch (err) {
      console.error('Search error:', err)
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current)
    }
    debounceRef.current = setTimeout(() => {
      performSearch(query)
    }, 300)
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current)
      }
    }
  }, [query, performSearch])

  return (
    <div className="relative">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gh-muted" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索工具、软件、AI..."
          className="w-full pl-12 pr-4 py-4 bg-gh-card border border-gh-border rounded-xl text-gh-text placeholder-gh-muted search-glow focus:outline-none focus:border-gh-accent/50 transition-all text-base"
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setResults([]); inputRef.current?.focus() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-md text-gh-muted hover:text-gh-text hover:bg-gh-border/50 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Results */}
      {query.trim() && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-gh-card border border-gh-border rounded-xl overflow-hidden shadow-2xl z-50 max-h-[400px] overflow-y-auto">
          {isLoading ? (
            <div className="p-6 text-center text-sm text-gh-muted">
              搜索中...
            </div>
          ) : results.length > 0 ? (
            <div className="py-2">
              {results.map((tool, index) => (
                <a
                  key={tool.id}
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onSelect && onSelect()}
                  className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-colors ${
                    index === selectedIndex
                      ? 'bg-gh-accent/10 border border-gh-accent/20'
                      : 'hover:bg-gh-hover'
                  }`}
                >
                  <img
                    src={tool.icon_url || getFaviconUrl(tool.url)}
                    alt=""
                    className="w-8 h-8 rounded-lg bg-gh-dark border border-gh-border object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-gh-text truncate">
                        {tool.name}
                      </span>
                      <ExternalLink className="w-3 h-3 text-gh-muted flex-shrink-0" />
                    </div>
                    <p className="text-xs text-gh-muted truncate mt-0.5">
                      {tool.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1 flex-shrink-0">
                    {tool.tags?.slice(0, 2).map((tag) => (
                      <TagBadge key={tag} tag={tag} size="sm" />
                    ))}
                  </div>
                  <ArrowRight className="w-4 h-4 text-gh-muted flex-shrink-0" />
                </a>
              ))}
            </div>
          ) : (
            <div className="p-6 text-center">
              <p className="text-sm text-gh-muted">
                未找到 "{query}" 相关结果
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default SearchBar
