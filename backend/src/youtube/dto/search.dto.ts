import { IsString, IsOptional, IsInt, Min, Max, IsIn } from 'class-validator';
import { Transform } from 'class-transformer';

export class SearchQueryDto {
  @IsString()
  @Transform(({ value }) => value?.trim())
  q: string;

  @IsOptional()
  @IsIn(['relevance', 'date', 'viewCount', 'rating'])
  order?: 'relevance' | 'date' | 'viewCount' | 'rating';

  @IsOptional()
  @IsString()
  pageToken?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  @Transform(({ value }) => parseInt(value, 10))
  maxResults?: number = 20;
}

export class VideoDetailsDto {
  @IsString()
  id: string;
}