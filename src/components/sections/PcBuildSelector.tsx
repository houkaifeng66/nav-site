'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Cpu, ChevronRight, Monitor, Wrench, Check } from 'lucide-react'
import { BUDGET_TIERS } from '@/constants/index'

interface IPCBuildDemo {
  budget: string
  cpu: string
  motherboard: string
  memory: string
  storage: string
  gpu: string
  case_psu: string
  price: number
  features: string[]
}

const DEMO_BUILDS: IPCBuildDemo[] = [
  {
    budget: '3000以内',
    cpu: 'Intel i3-12100F',
    motherboard: 'H610M 主板',
    memory: '16GB DDR4 3200',
    storage: '512GB NVMe SSD',
    gpu: '核显 / RX 6400',
    case_psu: 'MATX机箱 + 400W电源',
    price: 2899,
    features: ['日常办公', '网页浏览', '轻度视频'],
  },
  {
    budget: '5000左右',
    cpu: 'Intel i5-12400F',
    motherboard: 'B760M 主板',
    memory: '16GB DDR4 3200',
    storage: '1TB NVMe SSD',
    gpu: 'RTX 3060 12G',
    case_psu: 'MATX机箱 + 550W电源',
    price: 4999,
    features: ['1080P游戏', '视频剪辑', '编程开发'],
  },
  {
    budget: '8000左右',
    cpu: 'Intel i5-13600KF',
    motherboard: 'B760M 重炮手',
    memory: '32GB DDR4 3600',
    storage: '1TB NVMe SSD',
    gpu: 'RTX 4070 12G',
    case_psu: 'ATX机箱 + 650W金牌',
    price: 7999,
    features: ['2K高帧游戏', 'AI绘图', '3D渲染'],
  },
  {
    budget: '10000以上',
    cpu: 'Intel i7-14700KF',
    motherboard: 'Z790 主板',
    memory: '32GB DDR5 6000',
    storage: '2TB NVMe SSD',
    gpu: 'RTX 4070 Ti SUPER',
    case_psu: 'ATX机箱 + 850W金牌',
    price: 11999,
    features: ['4K游戏', '专业创作', '直播推流'],
  },
]

export const PcBuildSelector = () => {
  const [selectedBudget, setSelectedBudget] = useState(1)
  const build = DEMO_BUILDS[selectedBudget]

  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gh-accent/10 border border-gh-accent/20 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-gh-accent" />
          </div>
          <div>
            <h2 className="font-sora font-semibold text-xl text-gh-text">配置单推荐</h2>
            <p className="text-xs text-gh-muted mt-0.5">实体电脑店亲测配置</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Budget selector */}
          <div className="lg:col-span-1 space-y-3">
            {BUDGET_TIERS.map((tier, index) => (
              <button
                key={tier.label}
                onClick={() => setSelectedBudget(index)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                  selectedBudget === index
                    ? 'bg-gh-accent/10 border-gh-accent/30 shadow-lg shadow-gh-accent/5'
                    : 'bg-gh-card border-gh-border hover:border-gh-border/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className={`font-sora font-semibold text-sm ${
                      selectedBudget === index ? 'text-gh-accent' : 'text-gh-text'
                    }`}>
                      💰 {tier.label}
                    </div>
                    <div className="text-xs text-gh-muted mt-1">
                      {tier.desc}
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 transition-colors ${
                    selectedBudget === index ? 'text-gh-accent' : 'text-gh-muted'
                  }`} />
                </div>
              </button>
            ))}

            <Link
              href="/pc-build"
              className="flex items-center justify-center gap-2 w-full p-4 rounded-xl bg-gh-card border border-gh-border text-sm text-gh-accent hover:bg-gh-accent/10 hover:border-gh-accent/20 transition-colors"
            >
              <Wrench className="w-4 h-4" />
              查看全部配置方案
            </Link>
          </div>

          {/* Build details */}
          <div className="lg:col-span-2">
            <div className="bg-gh-card rounded-xl border border-gh-border p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-sora font-semibold text-lg text-gh-text">
                    {build.budget} 配置方案
                  </h3>
                  <p className="text-sm text-gh-muted mt-1">
                    适合 {build.features.join('、')}
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-sora text-2xl font-bold text-gh-accent">
                    ¥{build.price.toLocaleString()}
                  </div>
                  <div className="text-xs text-gh-muted">参考总价</div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { label: '处理器', value: build.cpu, icon: '🔲' },
                  { label: '主板', value: build.motherboard, icon: '📟' },
                  { label: '内存', value: build.memory, icon: '💾' },
                  { label: '硬盘', value: build.storage, icon: '💿' },
                  { label: '显卡', value: build.gpu, icon: '🎮' },
                  { label: '机箱电源', value: build.case_psu, icon: '🔌' },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 p-3 rounded-lg bg-gh-dark/50 border border-gh-border/50"
                  >
                    <span className="text-lg w-8 text-center">{item.icon}</span>
                    <div className="flex-1">
                      <div className="text-xs text-gh-muted">{item.label}</div>
                      <div className="text-sm text-gh-text font-medium">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gh-border">
                <div className="flex flex-wrap gap-2">
                  {build.features.map((feature) => (
                    <span
                      key={feature}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gh-featured/10 border border-gh-featured/20 text-xs text-gh-featured"
                    >
                      <Check className="w-3 h-3" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <Link
                  href="/contact"
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gh-accent text-gh-dark font-medium text-sm hover:bg-gh-accent/90 transition-colors"
                >
                  <Monitor className="w-4 h-4" />
                  咨询装机 / 到店体验
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PcBuildSelector
