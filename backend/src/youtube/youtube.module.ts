import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';
import { YoutubeService } from './youtube.service';
import { SearchController } from './search.controller';

@Module({
  imports: [HttpModule, ConfigModule],
  controllers: [SearchController],
  providers: [YoutubeService],
  exports: [YoutubeService],
})
export class YoutubeModule {}