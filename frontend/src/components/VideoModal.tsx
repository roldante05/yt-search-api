'use client'

import { YouTubeVideo } from '@/app/types'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

interface VideoModalProps {
  video: YouTubeVideo | null
  isOpen: boolean
  onClose: () => void
}

export function VideoModal({ video, isOpen, onClose }: VideoModalProps) {
  if (!video) return null

  const videoId = video.id.videoId
  const { title, channelTitle } = video.snippet

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 bg-black border-slate-800">
        <DialogHeader className="p-4 pb-0">
          <DialogTitle className="text-white pr-8">{title}</DialogTitle>
          <p className="text-sm text-slate-400">{channelTitle}</p>
        </DialogHeader>
        <div className="aspect-video w-full">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}