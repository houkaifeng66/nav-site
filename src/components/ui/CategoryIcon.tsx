'use client'

import React from 'react'
import Link from 'next/link'
import { ICategory } from '@/types/index'

interface ICategoryIconProps {
  category: ICategory
}

export const CategoryIcon = ({ category }: ICategoryIconProps) => {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group block"
    >
      <div className="glass rounded-2xl p-6 border border-gh-border/50 hover:border-gh-accent/30 transition-all duration-300 hover:shadow-lg hover:shadow-gh-accent/5">
        <div className="flex flex-col items-center text-center gap-3">
          <div className="w-14 h-14 rounded-2xl bg-gh-dark/60 border border-gh-border/50 flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
            {category.icon}
          </div>
          <div>
            <h3 className="font-sora font-semibold text-sm text-gh-text group-hover:text-gh-accent transition-colors">
              {category.name}
            </h3>
            <p className="text-xs text-gh-muted mt-1">
              {category.description}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default CategoryIcon
