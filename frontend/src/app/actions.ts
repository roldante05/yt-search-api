'use server'

import { SearchResponse } from './types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'

export async function searchVideos(
  query: string,
  order: string = 'relevance',
  pageToken?: string
): Promise<SearchResponse> {
  if (!query.trim()) {
    return { items: [], pageInfo: { totalResults: 0, resultsPerPage: 0 } }
  }

  const params = new URLSearchParams({
    q: query,
    order,
  })

  if (pageToken) {
    params.append('pageToken', pageToken)
  }

  const response = await fetch(`${API_URL}/api/search?${params.toString()}`, {
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('Failed to fetch videos')
  }

  return response.json()
}