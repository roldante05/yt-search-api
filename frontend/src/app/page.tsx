'use client'

import { useState, useCallback } from 'react'
import { SearchBar } from '@/components/SearchBar'
import { VideoGrid } from '@/components/VideoGrid'
import { VideoModal } from '@/components/VideoModal'
import { FilterSelect } from '@/components/FilterSelect'
import { searchVideos } from '@/app/actions'
import { YouTubeVideo } from '@/app/types'

export default function Home() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([])
  const [query, setQuery] = useState('')
  const [order, setOrder] = useState('relevance')
  const [nextPageToken, setNextPageToken] = useState<string | undefined>()
  const [hasMore, setHasMore] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [selectedVideo, setSelectedVideo] = useState<YouTubeVideo | null>(null)
  const [hasSearched, setHasSearched] = useState(false)

  const performSearch = useCallback(async (searchQuery: string, pageToken?: string) => {
    if (!searchQuery.trim()) {
      setVideos([])
      setHasSearched(false)
      return
    }

    setIsLoading(true)
    setHasSearched(true)

    try {
      const response = await searchVideos(searchQuery, order, pageToken)
      
      if (pageToken) {
        setVideos((prev) => [...prev, ...response.items])
      } else {
        setVideos(response.items)
      }
      
      setNextPageToken(response.nextPageToken)
      setHasMore(!!response.nextPageToken)
    } catch (error) {
      console.error('Error searching videos:', error)
      setVideos([])
    } finally {
      setIsLoading(false)
    }
  }, [order])

  const handleSearch = useCallback((searchQuery: string) => {
    setQuery(searchQuery)
    setNextPageToken(undefined)
    performSearch(searchQuery)
  }, [performSearch])

  const handleOrderChange = useCallback((newOrder: string) => {
    setOrder(newOrder)
    if (query) {
      setNextPageToken(undefined)
      performSearch(query)
    }
  }, [query, performSearch])

  const loadMore = useCallback(() => {
    if (nextPageToken && !isLoading) {
      performSearch(query, nextPageToken)
    }
  }, [nextPageToken, isLoading, performSearch, query])

  return (
    <main className="min-h-screen bg-black">
      <div className="flex flex-col items-center px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="mb-2 text-3xl font-bold text-white">
            <span className="text-red-600">YouTube</span> Search
          </h1>
          <p className="text-slate-400">Busca videos en YouTube</p>
        </div>

        <div className="flex w-full flex-col items-center gap-4">
          <SearchBar onSearch={handleSearch} />
          
          {hasSearched && (
            <div className="flex w-full max-w-3xl items-center justify-between">
              <p className="text-sm text-slate-400">
                {videos.length > 0 && `${videos.length} resultados`}
              </p>
              <FilterSelect value={order} onChange={handleOrderChange} />
            </div>
          )}
        </div>

        <div className="mt-8 w-full max-w-7xl">
          <VideoGrid
            videos={videos}
            onVideoClick={setSelectedVideo}
            hasMore={hasMore}
            isLoading={isLoading}
            loadMore={loadMore}
          />
        </div>
      </div>

      <VideoModal
        video={selectedVideo}
        isOpen={!!selectedVideo}
        onClose={() => setSelectedVideo(null)}
      />
    </main>
  )
}