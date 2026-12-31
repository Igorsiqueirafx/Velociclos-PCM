'use client'

import Image from 'next/image'
import AppleCard from '@/components/AppleCard'
import { Play } from 'lucide-react'

interface VideoCardCompactProps {
  _videoId: string
  title: string
  thumbnail: string
  publishedAt: string
  viewCount?: string
  onPlay: () => void
}

export default function VideoCardCompact({ _videoId: _v, title, thumbnail, publishedAt, viewCount, onPlay }: VideoCardCompactProps) {
  return (
    <AppleCard hover className="group h-full cursor-pointer" onClick={onPlay}>
      <div className="flex gap-3 p-3">
        <div className="relative w-32 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-[#121212]">
          <Image
            src={thumbnail}
            alt={title}
            fill
            className="object-cover transition-opacity duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <div className="w-8 h-8 bg-[#d8b456] text-[#081321] rounded-full flex items-center justify-center">
              <Play aria-hidden="true" size={14} fill="currentColor" />
            </div>
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-medium text-white line-clamp-2 group-hover:text-[#d8b456] transition-colors">
            {title}
          </h4>
          <p className="text-xs text-[#8a8a8d] mt-1">
            {new Date(publishedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
          </p>
          {viewCount && (
            <p className="text-xs text-[#8a8a8d]">
              {viewCount} visualizações
            </p>
          )}
        </div>
      </div>
    </AppleCard>
  )
}
