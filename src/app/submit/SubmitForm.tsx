'use client'

import React, { useState } from 'react'
import { Send, Check, AlertCircle, Link2, FileText, Tag, MessageSquare, User } from 'lucide-react'
import { CATEGORIES } from '@/constants/index'
import { createSubmission } from '@/lib/queries'

export const SubmitForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    description: '',
    category: '',
    reason: '',
    contact: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    if (!formData.name || !formData.url || !formData.description || !formData.category) {
      setError('请填写必填项')
      setIsSubmitting(false)
      return
    }

    try {
      await createSubmission(formData)
      setIsSubmitted(true)
      setFormData({ name: '', url: '', description: '', category: '', reason: '', contact: '' })
    } catch (err) {
      console.error('Submission error:', err)
      setError('提交失败，请稍后重试。如果问题持续，请直接发送邮件。')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError('')
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-12 h-12 rounded-xl bg-gh-accent/10 border border-gh-accent/20 flex items-center justify-center mx-auto mb-4">
          <Send className="w-6 h-6 text-gh-accent" />
        </div>
        <h1 className="font-sora text-2xl sm:text-3xl font-bold text-gh-text mb-2">
          工具投稿
        </h1>
        <p className="text-sm text-gh-muted">
          推荐你发现的优质工具，审核通过后会上线展示
        </p>
      </div>

      {isSubmitted ? (
        <div className="bg-gh-card rounded-xl border border-gh-featured/30 p-8 text-center">
          <div className="w-16 h-16 rounded-full bg-gh-featured/10 border border-gh-featured/20 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-gh-featured" />
          </div>
          <h2 className="font-sora text-xl font-semibold text-gh-text mb-2">
            提交成功！
          </h2>
          <p className="text-sm text-gh-muted mb-4">
            感谢你的推荐，我们会尽快审核。如果通过，会邮件通知你。
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-6 py-2 rounded-lg bg-gh-accent/10 text-gh-accent text-sm font-medium border border-gh-accent/20 hover:bg-gh-accent/20 transition-colors"
          >
            继续投稿
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-gh-card rounded-xl border border-gh-border p-6 sm:p-8 space-y-6">
          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-gh-hot/10 border border-gh-hot/20 text-sm text-gh-hot">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gh-text mb-2">
              <FileText className="w-4 h-4 text-gh-muted" />
              网站名称 <span className="text-gh-hot">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="例如：ChatGPT"
              className="w-full px-4 py-3 bg-gh-dark rounded-lg border border-gh-border text-gh-text placeholder-gh-muted focus:outline-none focus:border-gh-accent/50 transition-colors"
            />
          </div>

          {/* URL */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gh-text mb-2">
              <Link2 className="w-4 h-4 text-gh-muted" />
              网站链接 <span className="text-gh-hot">*</span>
            </label>
            <input
              type="url"
              value={formData.url}
              onChange={(e) => handleChange('url', e.target.value)}
              placeholder="https://example.com"
              className="w-full px-4 py-3 bg-gh-dark rounded-lg border border-gh-border text-gh-text placeholder-gh-muted focus:outline-none focus:border-gh-accent/50 transition-colors"
            />
          </div>

          {/* Description */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gh-text mb-2">
              <FileText className="w-4 h-4 text-gh-muted" />
              网站简介 <span className="text-gh-hot">*</span>
              <span className="text-xs text-gh-muted font-normal">（限50字）</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              maxLength={50}
              rows={3}
              placeholder="一句话介绍这个工具是做什么的"
              className="w-full px-4 py-3 bg-gh-dark rounded-lg border border-gh-border text-gh-text placeholder-gh-muted focus:outline-none focus:border-gh-accent/50 transition-colors resize-none"
            />
            <div className="text-right text-xs text-gh-muted mt-1">
              {formData.description.length}/50
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gh-text mb-2">
              <Tag className="w-4 h-4 text-gh-muted" />
              推荐分类 <span className="text-gh-hot">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleChange('category', e.target.value)}
              className="w-full px-4 py-3 bg-gh-dark rounded-lg border border-gh-border text-gh-text focus:outline-none focus:border-gh-accent/50 transition-colors appearance-none cursor-pointer"
            >
              <option value="" className="bg-gh-card">请选择分类</option>
              {CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.slug} className="bg-gh-card">
                  {cat.icon} {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Reason */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gh-text mb-2">
              <MessageSquare className="w-4 h-4 text-gh-muted" />
              推荐理由
              <span className="text-xs text-gh-muted font-normal">（选填）</span>
            </label>
            <textarea
              value={formData.reason}
              onChange={(e) => handleChange('reason', e.target.value)}
              rows={3}
              placeholder="为什么推荐这个工具？有什么特别之处？"
              className="w-full px-4 py-3 bg-gh-dark rounded-lg border border-gh-border text-gh-text placeholder-gh-muted focus:outline-none focus:border-gh-accent/50 transition-colors resize-none"
            />
          </div>

          {/* Contact */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gh-text mb-2">
              <User className="w-4 h-4 text-gh-muted" />
              联系方式
              <span className="text-xs text-gh-muted font-normal">（选填，用于审核通知）</span>
            </label>
            <input
              type="text"
              value={formData.contact}
              onChange={(e) => handleChange('contact', e.target.value)}
              placeholder="邮箱或微信"
              className="w-full px-4 py-3 bg-gh-dark rounded-lg border border-gh-border text-gh-text placeholder-gh-muted focus:outline-none focus:border-gh-accent/50 transition-colors"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gh-accent text-gh-dark font-medium hover:bg-gh-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4" />
            {isSubmitting ? '提交中...' : '提交推荐'}
          </button>
        </form>
      )}
    </div>
  )
}

export default SubmitForm
