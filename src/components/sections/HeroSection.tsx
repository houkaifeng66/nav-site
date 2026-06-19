'use client'

import React, { useState, useEffect, useRef } from 'react'
import { SearchBar } from '@/components/ui/SearchBar'

export const HeroSection = () => {
  const [displayText, setDisplayText] = useState('')
  const fullText = '找软件、找工具、找配置 —— 都在这里'
  const [showCursor, setShowCursor] = useState(true)
  const [isTypingDone, setIsTypingDone] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    let currentIndex = 0
    intervalRef.current = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(intervalRef.current)
        setIsTypingDone(true)
      }
    }, 80)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [])

  // Blinking cursor
  useEffect(() => {
    if (isTypingDone) return
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 530)
    return () => clearInterval(cursorInterval)
  }, [isTypingDone])

  // Fade in subtitle after typing
  const [showSubtitle, setShowSubtitle] = useState(false)
  useEffect(() => {
    if (isTypingDone) {
      const timer = setTimeout(() => setShowSubtitle(true), 300)
      return () => clearTimeout(timer)
    }
  }, [isTypingDone])

  return (
    <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-4 overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-gh-accent/5 via-transparent to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Typing title */}
        <div className="h-16 sm:h-20 flex items-center justify-center">
          <h1 className="font-sora text-2xl sm:text-4xl md:text-5xl font-bold text-gh-text whitespace-nowrap">
            {displayText}
            <span
              className={`inline-block w-0.5 h-8 sm:h-10 bg-gh-accent ml-1 align-middle ${
                showCursor ? 'opacity-100' : 'opacity-0'
              } transition-opacity duration-100`}
            />
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className={`text-sm sm:text-base text-gh-muted max-w-xl mx-auto leading-relaxed transition-all duration-700 ${
            showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          专业电脑店背景，精选软件、工具、硬件配置。帮你节省筛选时间，直接获得靠谱推荐。
        </p>

        {/* Search bar */}
        <div
          className={`max-w-2xl mx-auto transition-all duration-700 delay-200 ${
            showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <SearchBar />
        </div>

        {/* Stats */}
        <div
          className={`flex items-center justify-center gap-8 sm:gap-12 pt-4 transition-all duration-700 delay-400 ${
            showSubtitle ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <div className="text-center">
            <div className="font-sora text-2xl sm:text-3xl font-bold text-gh-accent">200+</div>
            <div className="text-xs text-gh-muted mt-1">收录工具</div>
          </div>
          <div className="w-px h-10 bg-gh-border" />
          <div className="text-center">
            <div className="font-sora text-2xl sm:text-3xl font-bold text-gh-accent">6</div>
            <div className="text-xs text-gh-muted mt-1">分类导航</div>
          </div>
          <div className="w-px h-10 bg-gh-border" />
          <div className="text-center">
            <div className="font-sora text-2xl sm:text-3xl font-bold text-gh-accent">10年</div>
            <div className="text-xs text-gh-muted mt-1">实体经验</div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gh-dark to-transparent pointer-events-none" />
    </section>
  )
}

export default HeroSection
