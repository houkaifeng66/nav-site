import React from 'react'
import { Metadata } from 'next'
import { Cpu, Check, Monitor, Mail, MessageCircle } from 'lucide-react'
import { BUDGET_TIERS } from '@/constants/index'
import { getPCBuilds } from '@/lib/queries'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: `配置单推荐 - ${siteConfig.name}`,
  description: '实体电脑店亲测配置方案，从入门办公到旗舰发烧，满足不同预算需求。',
}

const DEMO_BUILDS = [
  {
    budget_label: '3000以内', budget_min: 0, budget_max: 3000,
    cpu: 'Intel i3-12100F', motherboard: 'H610M 主板',
    memory: '16GB DDR4 3200', storage: '512GB NVMe SSD',
    gpu: '核显 / RX 6400', case_psu: 'MATX机箱 + 400W电源',
    total_price: 2899, use_case: '日常办公、网页浏览、轻度视频',
  },
  {
    budget_label: '5000左右', budget_min: 3000, budget_max: 6000,
    cpu: 'Intel i5-12400F', motherboard: 'B760M 主板',
    memory: '16GB DDR4 3200', storage: '1TB NVMe SSD',
    gpu: 'RTX 3060 12G', case_psu: 'MATX机箱 + 550W电源',
    total_price: 4999, use_case: '1080P游戏、视频剪辑、编程开发',
  },
  {
    budget_label: '8000左右', budget_min: 6000, budget_max: 9000,
    cpu: 'Intel i5-13600KF', motherboard: 'B760M 重炮手',
    memory: '32GB DDR4 3600', storage: '1TB NVMe SSD',
    gpu: 'RTX 4070 12G', case_psu: 'ATX机箱 + 650W金牌',
    total_price: 7999, use_case: '2K高帧游戏、AI绘图、3D渲染',
  },
  {
    budget_label: '10000以上', budget_min: 9000, budget_max: 99999,
    cpu: 'Intel i7-14700KF', motherboard: 'Z790 主板',
    memory: '32GB DDR5 6000', storage: '2TB NVMe SSD',
    gpu: 'RTX 4070 Ti SUPER', case_psu: 'ATX机箱 + 850W金牌',
    total_price: 11999, use_case: '4K游戏、专业创作、直播推流',
  },
]

export default async function PCBuildPage() {
  let builds: Awaited<ReturnType<typeof getPCBuilds>> = []
  try {
    builds = await getPCBuilds()
  } catch (err) {
    console.error('Failed to fetch PC builds:', err)
  }

  if (builds.length === 0) {
    builds = DEMO_BUILDS as any[]
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gh-accent/10 border border-gh-accent/20 flex items-center justify-center">
            <Cpu className="w-6 h-6 text-gh-accent" />
          </div>
          <div>
            <h1 className="font-sora text-2xl sm:text-3xl font-bold text-gh-text">
              配置单推荐
            </h1>
            <p className="text-sm text-gh-muted mt-1">
              实体电脑店亲测配置，从入门到旗舰全覆盖
            </p>
          </div>
        </div>
      </div>

      {/* Builds */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {builds.map((build: any) => (
          <div
            key={build.id || build.budget_label}
            className="bg-gh-card rounded-xl border border-gh-border p-6 hover:border-gh-accent/20 transition-colors"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gh-accent/10 border border-gh-accent/20 text-xs text-gh-accent font-medium">
                  💰 {build.budget_label}
                </span>
              </div>
              <div className="text-right">
                <div className="font-sora text-xl font-bold text-gh-accent">
                  ¥{(build.total_price || build.price).toLocaleString()}
                </div>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              {[
                { label: '处理器', value: build.cpu },
                { label: '主板', value: build.motherboard },
                { label: '内存', value: build.memory },
                { label: '硬盘', value: build.storage },
                { label: '显卡', value: build.gpu },
                { label: '机箱电源', value: build.case_psu },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between py-2 px-3 rounded-lg bg-gh-dark/50 border border-gh-border/50"
                >
                  <span className="text-xs text-gh-muted">{item.label}</span>
                  <span className="text-sm text-gh-text font-medium">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gh-border">
              <div className="flex items-center gap-2 mb-3">
                <Check className="w-4 h-4 text-gh-featured" />
                <span className="text-sm text-gh-muted">
                  适合 {build.use_case}
                </span>
              </div>
              <a
                href={`mailto:${siteConfig.email}?subject=咨询配置单：${build.budget_label}`}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-gh-accent text-gh-dark font-medium text-sm hover:bg-gh-accent/90 transition-colors"
              >
                <Monitor className="w-4 h-4" />
                咨询此配置 / 到店装机
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Contact CTA */}
      <div className="mt-12 p-6 bg-gh-card rounded-xl border border-gh-border text-center">
        <h3 className="font-sora font-semibold text-lg text-gh-text mb-2">
          需要定制配置？
        </h3>
        <p className="text-sm text-gh-muted mb-4">
          告诉我们你的具体需求和预算，我们为你量身定制最优方案
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gh-accent/10 text-gh-accent text-sm font-medium border border-gh-accent/20 hover:bg-gh-accent/20 transition-colors"
          >
            <Mail className="w-4 h-4" />
            {siteConfig.email}
          </a>
          <span className="flex items-center gap-2 text-sm text-gh-muted">
            <MessageCircle className="w-4 h-4" />
            微信：{siteConfig.wechat}
          </span>
        </div>
      </div>
    </div>
  )
}
