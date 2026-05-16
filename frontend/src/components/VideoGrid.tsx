'use client'

import { useEffect, useRef } from 'react'
import { YouTubeVideo } from '@/app/types'
import { VideoCard } from './VideoCard'
import { LoadingSkeleton } from './LoadingSkeleton'

interface VideoGridProps {
  videos: YouTubeVideo[]
  onVideoClick: (video: YouTubeVideo) => void
  hasMore: boolean
  isLoading: boolean
  loadMore: () => void
}

export function VideoGrid({ videos, onVideoClick, hasMore, isLoading, loadMore }: VideoGridProps) {
  const observerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          loadMore()
        }
      },
      { threshold: 0.1 }
    )

    if (observerRef.current) {
      observer.observe(observerRef.current)
    }

    return () => observer.disconnect()
  }, [hasMore, isLoading, loadMore])

  if (videos.length === 0 && !isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="mb-4 text-6xl">🔍</div>
        <h2 className="text-xl font-semibold text-white">No se encontraron videos</h2>
        <p className="mt-2 text-slate-400">Intenta con diferentes palabras clave</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {videos.map((video) => (
          <VideoCard
            key={video.id.videoId}
            video={video}
            onClick={() => onVideoClick(video)}
          />
        ))}
      </div>

      {hasMore && (
        <div ref={observerRef} className="flex justify-center py-8">
          {isLoading && <LoadingSkeleton />}
        </div>
      )}

      {isLoading && videos.length === 0 && (
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <LoadingSkeleton key={i} variant="card" />
          ))}
        </div>
      )}
    </div>
  )
}