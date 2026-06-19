import React from 'react'
import { Metadata } from 'next'
import { Mail, MessageCircle, Music, MapPin, Clock } from 'lucide-react'
import { siteConfig } from '@/lib/config'

export const metadata: Metadata = {
  title: `联系我们 - ${siteConfig.name}`,
  description: '有装机需求、合作投稿、问题反馈均可联系。',
}

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="font-sora text-2xl sm:text-3xl font-bold text-gh-text mb-2">
          联系我们
        </h1>
        <p className="text-sm text-gh-muted">
          有装机需求、合作投稿、问题反馈，随时联系
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        {/* Email */}
        <a
          href={`mailto:${siteConfig.email}`}
          className="group flex items-center gap-4 p-5 bg-gh-card rounded-xl border border-gh-border hover:border-gh-accent/30 transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-gh-accent/10 border border-gh-accent/20 flex items-center justify-center flex-shrink-0">
            <Mail className="w-6 h-6 text-gh-accent" />
          </div>
          <div>
            <div className="text-sm font-medium text-gh-text group-hover:text-gh-accent transition-colors">
              邮箱
            </div>
            <div className="text-xs text-gh-muted mt-1">
              {siteConfig.email}
            </div>
          </div>
        </a>

        {/* WeChat */}
        <div className="flex items-center gap-4 p-5 bg-gh-card rounded-xl border border-gh-border">
          <div className="w-12 h-12 rounded-xl bg-gh-featured/10 border border-gh-featured/20 flex items-center justify-center flex-shrink-0">
            <MessageCircle className="w-6 h-6 text-gh-featured" />
          </div>
          <div>
            <div className="text-sm font-medium text-gh-text">
              微信
            </div>
            <div className="text-xs text-gh-muted mt-1">
              {siteConfig.wechat}
            </div>
          </div>
        </div>

        {/* Douyin */}
        <div className="flex items-center gap-4 p-5 bg-gh-card rounded-xl border border-gh-border">
          <div className="w-12 h-12 rounded-xl bg-gh-hot/10 border border-gh-hot/20 flex items-center justify-center flex-shrink-0">
            <Music className="w-6 h-6 text-gh-hot" />
          </div>
          <div>
            <div className="text-sm font-medium text-gh-text">
              抖音
            </div>
            <div className="text-xs text-gh-muted mt-1">
              {siteConfig.douyin}
            </div>
          </div>
        </div>

        {/* Hours */}
        <div className="flex items-center gap-4 p-5 bg-gh-card rounded-xl border border-gh-border">
          <div className="w-12 h-12 rounded-xl bg-gh-accent/10 border border-gh-accent/20 flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 text-gh-accent" />
          </div>
          <div>
            <div className="text-sm font-medium text-gh-text">
              回复时间
            </div>
            <div className="text-xs text-gh-muted mt-1">
              工作日 9:00 - 21:00
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="p-6 bg-gh-card rounded-xl border border-gh-border text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-gh-accent" />
          <h3 className="font-sora font-semibold text-lg text-gh-text">
            欢迎到店体验
          </h3>
        </div>
        <p className="text-sm text-gh-muted mb-4">
          我们有实体店面，可以现场看配置、试装机、面对面交流。装机需求直接到店更放心。
        </p>
        <a
          href={`mailto:${siteConfig.email}?subject=预约到店咨询`}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gh-accent text-gh-dark font-medium text-sm hover:bg-gh-accent/90 transition-colors"
        >
          <Mail className="w-4 h-4" />
          预约到店咨询
        </a>
      </div>
    </div>
  )
}
