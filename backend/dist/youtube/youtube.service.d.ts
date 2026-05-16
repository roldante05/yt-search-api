import { ConfigService } from '@nestjs/config';
import { HttpService } from '@nestjs/axios';
import { SearchQueryDto } from './dto/search.dto';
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
            medium: {
                url: string;
            };
            high: {
                url: string;
            };
            default: {
                url: string;
            };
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
export declare class YoutubeService {
    private readonly configService;
    private readonly httpService;
    private readonly baseUrl;
    constructor(configService: ConfigService, httpService: HttpService);
    private getApiKey;
    searchVideos(query: SearchQueryDto): Promise<YouTubeSearchResponse>;
    getVideoDetails(id: string): Promise<VideoDetailsResponse>;
}
