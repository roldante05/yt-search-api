export interface YouTubeVideo {
  id: {
    videoId: string;
  };
  snippet: {
    title: string;
    description: string;
    channelTitle: string;
    publishedAt: string;
    thumbnails: {
      medium: { url: string };
      high: { url: string };
      default: { url: string };
    };
  };
  contentDetails?: {
    duration: string;
  };
  statistics?: {
    viewCount: string;
  };
}

export interface SearchResponse {
  items: YouTubeVideo[];
  nextPageToken?: string;
  prevPageToken?: string;
  pageInfo: {
    totalResults: number;
    resultsPerPage: number;
  };
}

export interface VideoCardProps {
  video: YouTubeVideo;
  onClick: () => void;
}

export interface VideoGridProps {
  videos: YouTubeVideo[];
  onVideoClick: (video: YouTubeVideo) => void;
  hasMore: boolean;
  isLoading: boolean;
  loadMore: () => void;
}

export interface SearchBarProps {
  onSearch: (query: string) => void;
  initialValue?: string;
}

export interface FilterSelectProps {
  value: string;
  onChange: (value: string) => void;
}