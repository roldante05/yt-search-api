export declare class SearchQueryDto {
    q: string;
    order?: 'relevance' | 'date' | 'viewCount' | 'rating';
    pageToken?: string;
    maxResults?: number;
}
export declare class VideoDetailsDto {
    id: string;
}
