"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.YoutubeService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let YoutubeService = class YoutubeService {
    configService;
    httpService;
    baseUrl = 'https://www.googleapis.com/youtube/v3';
    constructor(configService, httpService) {
        this.configService = configService;
        this.httpService = httpService;
    }
    getApiKey() {
        const apiKey = this.configService.get('YOUTUBE_API_KEY');
        if (!apiKey) {
            throw new Error('YOUTUBE_API_KEY is not configured');
        }
        return apiKey;
    }
    async searchVideos(query) {
        const params = new URLSearchParams({
            part: 'snippet,contentDetails,statistics',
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
        const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url));
        return response.data;
    }
    async getVideoDetails(id) {
        const params = new URLSearchParams({
            part: 'snippet,contentDetails,statistics',
            id: id,
            key: this.getApiKey(),
        });
        const url = `${this.baseUrl}/videos?${params.toString()}`;
        const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url));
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
};
exports.YoutubeService = YoutubeService;
exports.YoutubeService = YoutubeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        axios_1.HttpService])
], YoutubeService);
//# sourceMappingURL=youtube.service.js.map