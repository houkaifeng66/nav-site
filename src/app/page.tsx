import React from 'react'
import { Metadata } from 'next'
import { HeroSection } from '@/components/sections/HeroSection'
import { HotList } from '@/components/sections/HotList'
import { PcBuildSelector } from '@/components/sections/PcBuildSelector'
import { CategoryIcon } from '@/components/ui/CategoryIcon'
import { ToolCard } from '@/components/ui/ToolCard'
import { CATEGORIES } from '@/constants/index'
import { siteConfig } from '@/lib/config'
import { getHotTools, getNewTools, getFeaturedTools } from '@/lib/queries'

export const metadata: Metadata = {
  title: `${siteConfig.name} — 找软件、找工具、找配置`,
  description: siteConfig.description,
}

export default async function HomePage() {
  let hotTools: Awaited<ReturnType<typeof getHotTools>> = []
  let newTools: Awaited<ReturnType<typeof getNewTools>> = []
  let featuredTools: Awaited<ReturnType<typeof getFeaturedTools>> = []

  try {
    [hotTools, newTools, featuredTools] = await Promise.all([
      getHotTools(),
      getNewTools(),
      getFeaturedTools(),
    ])
  } catch (err) {
    console.error('Failed to fetch tools:', err)
  }

  // Fallback demo data if Supabase is not configured
  if (hotTools.length === 0) {
    hotTools = [
      {
        id: '1', name: 'Cursor', url: 'https://cursor.com',
        description: 'AI驱动的代码编辑器，内置GPT-4，让编程效率翻倍',
        category: 'ai', tags: ['AI', '编程', '免费'], is_hot: true,
      },
      {
        id: '2', name: 'ChatGPT', url: 'https://chat.openai.com',
        description: 'OpenAI出品的AI对话助手，写作、编程、翻译全能',
        category: 'ai', tags: ['AI', '写作', '热门'], is_hot: true,
      },
      {
        id: '3', name: '7-Zip', url: 'https://www.7-zip.org',
        description: '开源免费压缩软件，支持多种格式，压缩率高',
        category: 'software', tags: ['免费', '开源', '文件'], is_hot: true,
      },
      {
        id: '4', name: 'VS Code', url: 'https://code.visualstudio.com',
        description: '微软出品的免费代码编辑器，插件生态丰富',
        category: 'github', tags: ['免费', '开源', '编程'], is_hot: true,
      },
      {
        id: '5', name: 'Remove.bg', url: 'https://www.remove.bg',
        description: 'AI一键抠图，自动去除背景，效果精准',
        category: 'tools', tags: ['AI', '图片', '免费'], is_hot: true,
      },
    ] as any[]
  }

  if (newTools.length === 0) {
    newTools = [
      {
        id: '6', name: 'Bolt.new', url: 'https://bolt.new',
        description: 'AI全栈开发工具，一句话生成完整应用',
        category: 'ai', tags: ['AI', '编程', '新上线'], is_new: true,
      },
      {
        id: '7', name: 'Excalidraw', url: 'https://excalidraw.com',
        description: '手绘风格流程图工具，协作功能强大',
        category: 'tools', tags: ['免费', '设计师', '新上线'], is_new: true,
      },
      {
        id: '8', name: 'Ollama', url: 'https://ollama.com',
        description: '本地运行大语言模型，隐私安全，无需联网',
        category: 'ai', tags: ['开源', 'AI', '开发者'], is_new: true,
      },
    ] as any[]
  }

  if (featuredTools.length === 0) {
    featuredTools = [
      {
        id: '9', name: 'Screenity', url: 'https://www.screenity.com',
        description: '免费开源的屏幕录制工具，支持标注和剪辑',
        category: 'tools', tags: ['免费', '开源', '视频'], is_featured: true,
      },
      {
        id: '10', name: 'ShareX', url: 'https://getsharex.com',
        description: '功能强大的截图和文件分享工具，支持自定义工作流',
        category: 'software', tags: ['免费', '开源', '文件'], is_featured: true,
      },
      {
        id: '11', name: 'Notion', url: 'https://www.notion.so',
        description: '全能笔记和知识管理工具，支持数据库和协作',
        category: 'tools', tags: ['办公', '免费', '小白友好'], is_featured: true,
      },
      {
        id: '12', name: 'Figma', url: 'https://www.figma.com',
        description: '在线设计协作工具，UI/UX设计行业标准',
        category: 'tools', tags: ['免费', '设计师', '办公'], is_featured: true,
      },
    ] as any[]
  }

  return (
    <div className="animate-fade-in">
      <HeroSection />

      {/* Categories */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gh-accent/10 border border-gh-accent/20 flex items-center justify-center">
              <span className="text-lg">📂</span>
            </div>
            <h2 className="font-sora font-semibold text-xl text-gh-text">分类导航</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map((cat) => (
              <CategoryIcon key={cat.slug} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* Hot List */}
      <HotList tools={hotTools} />

      {/* Featured Tools */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gh-featured/10 border border-gh-featured/20 flex items-center justify-center">
              <span className="text-lg">⭐</span>
            </div>
            <div>
              <h2 className="font-sora font-semibold text-xl text-gh-text">编辑推荐</h2>
              <p className="text-xs text-gh-muted mt-0.5">实体电脑店亲测好用</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool as any} />
            ))}
          </div>
        </div>
      </section>

      {/* New Tools */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gh-accent/10 border border-gh-accent/20 flex items-center justify-center">
              <span className="text-lg">🆕</span>
            </div>
            <div>
              <h2 className="font-sora font-semibold text-xl text-gh-text">最新收录</h2>
              <p className="text-xs text-gh-muted mt-0.5">最近发现的好工具</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {newTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool as any} />
            ))}
          </div>
        </div>
      </section>

      {/* PC Build */}
      <PcBuildSelector />
    </div>
  )
}
