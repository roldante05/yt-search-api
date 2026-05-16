import { Controller, Get, Query, Param, HttpException, HttpStatus } from '@nestjs/common';
import { YoutubeService, YouTubeSearchResponse, VideoDetailsResponse } from './youtube.service';
import { SearchQueryDto, VideoDetailsDto } from './dto/search.dto';
import { Validate } from 'class-validator';

@Controller('api')
export class SearchController {
  constructor(private readonly youtubeService: YoutubeService) {}

  @Get('search')
  async search(@Query() query: SearchQueryDto): Promise<YouTubeSearchResponse> {
    try {
      return await this.youtubeService.searchVideos(query);
    } catch (error) {
      if (error instanceof Error) {
        throw new HttpException(
          { message: error.message },
          HttpStatus.BAD_GATEWAY,
        );
      }
      throw new HttpException(
        { message: 'Failed to search videos' },
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  @Get('videos/:id')
  async getVideo(@Param() params: VideoDetailsDto): Promise<VideoDetailsResponse> {
    try {
      return await this.youtubeService.getVideoDetails(params.id);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === 'Video not found') {
          throw new HttpException(
            { message: 'Video not found' },
            HttpStatus.NOT_FOUND,
          );
        }
        throw new HttpException(
          { message: error.message },
          HttpStatus.BAD_GATEWAY,
        );
      }
      throw new HttpException(
        { message: 'Failed to get video details' },
        HttpStatus.BAD_GATEWAY,
      );
    }
  }
}