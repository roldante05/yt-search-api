'use client'

import { YouTubeVideo } from '@/app/types'

interface VideoCardProps {
  video: YouTubeVideo
  onClick: () => void
}

function parseDuration(isoDuration: string): string {
  const match = isoDuration.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!match) return ''

  const hours = match[1] ? parseInt(match[1]) : 0
  const minutes = match[2] ? parseInt(match[2]) : 0
  const seconds = match[3] ? parseInt(match[3]) : 0

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

function formatDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = Math.abs(now.getTime() - date.getTime())
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

  if (diffDays < 7) return `hace ${diffDays} días`
  if (diffDays < 30) return `hace ${Math.floor(diffDays / 7)} semanas`
  if (diffDays < 365) return `hace ${Math.floor(diffDays / 30)} meses`
  return `hace ${Math.floor(diffDays / 365)} años`
}

export function VideoCard({ video, onClick }: VideoCardProps) {
  const { title, channelTitle, publishedAt, thumbnails } = video.snippet
  const thumbnail = thumbnails.high?.url || thumbnails.medium?.url
  const duration = video.contentDetails?.duration ? parseDuration(video.contentDetails.duration) : ''

  return (
    <div
      onClick={onClick}
      className="group cursor-pointer rounded-xl bg-slate-900 p-0 transition-all hover:bg-slate-800"
    >
      <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-800">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover transition-transform group-hover:scale-105"
          loading="lazy"
        />
        {duration && (
          <span className="absolute bottom-2 right-2 rounded bg-black/80 px-1.5 py-0.5 text-xs font-medium text-white">
            {duration}
          </span>
        )}
      </div>
      <div className="mt-3 px-1">
        <h3 className="line-clamp-2 text-sm font-semibold text-white group-hover:text-red-500">
          {title}
        </h3>
        <p className="mt-1 text-xs text-slate-400">{channelTitle}</p>
        <p className="text-xs text-slate-500">{formatDate(publishedAt)}</p>
      </div>
    </div>
  )
}