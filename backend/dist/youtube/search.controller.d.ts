import { YoutubeService, YouTubeSearchResponse, VideoDetailsResponse } from './youtube.service';
import { SearchQueryDto, VideoDetailsDto } from './dto/search.dto';
export declare class SearchController {
    private readonly youtubeService;
    constructor(youtubeService: YoutubeService);
    search(query: SearchQueryDto): Promise<YouTubeSearchResponse>;
    getVideo(params: VideoDetailsDto): Promise<VideoDetailsResponse>;
}
