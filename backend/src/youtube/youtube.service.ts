import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { SearchQueryDto, VideoDetailsDto } from './dto/search.dto';

export interface YouTubeSearchResponse {
  items: YouTubeVideo[];
  nextPageToken?: string;
  prevPageToken?: string;
  pageInfo: {
    totalResults: number;
    resultsPerPage: number;
  };
}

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
    likeCount?: string;
  };
}

export interface VideoDetailsResponse {
  id: string;
  title: string;
  description: string;
  channelTitle: string;
  publishedAt: string;
  duration: string;
  viewCount: string;
  likeCount?: string;
  thumbnail: string;
}

@Injectable()
export class YoutubeService {
  private readonly baseUrl = 'https://www.googleapis.com/youtube/v3';

  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  private getApiKey(): string {
    const apiKey = this.configService.get<string>('YOUTUBE_API_KEY');
    if (!apiKey) {
      throw new Error('YOUTUBE_API_KEY is not configured');
    }
    return apiKey;
  }

  async searchVideos(query: SearchQueryDto): Promise<YouTubeSearchResponse> {
    const params = new URLSearchParams({
      part: 'snippet',
      type: 'video',
      maxResults: query.maxResults?.toString() || '20',
      q: query.q,
      order: query.order || 'relevance',
      key: this.getApiKey(),
    });

    if (query.pageToken) {
      params.append('pageToken', query.pageToken);
    }

    const url = `${this.baseUrl}/search?${params.toString()}`;
    console.log('YouTube API URL:', url);
    
    try {
      const response = await firstValueFrom(this.httpService.get<YouTubeSearchResponse>(url));
      return response.data;
    } catch (error) {
      console.error('YouTube API Error:', error.response?.data || error.message);
      throw error;
    }
  }

  async getVideoDetails(id: string): Promise<VideoDetailsResponse> {
    const params = new URLSearchParams({
      part: 'snippet,contentDetails,statistics',
      id: id,
      key: this.getApiKey(),
    });

    const url = `${this.baseUrl}/videos?${params.toString()}`;
    const response = await firstValueFrom(this.httpService.get<{
      items: YouTubeVideo[];
    }>(url));

    if (!response.data.items || response.data.items.length === 0) {
      throw new Error('Video not found');
    }

    const video = response.data.items[0];
    const snippet = video.snippet;
    const contentDetails = video.contentDetails || { duration: 'PT0S' };
    const statistics = video.statistics || { viewCount: '0' };

    return {
      id: video.id.videoId,
      title: snippet.title,
      description: snippet.description,
      channelTitle: snippet.channelTitle,
      publishedAt: snippet.publishedAt,
      duration: contentDetails.duration,
      viewCount: statistics.viewCount,
      likeCount: statistics.likeCount,
      thumbnail: snippet.thumbnails.high?.url || snippet.thumbnails.medium?.url || '',
    };
  }
}