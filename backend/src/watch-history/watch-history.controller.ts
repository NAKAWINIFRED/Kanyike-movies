import {
  Controller,
  Post,
  Body,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';
import { WatchHistoryService } from './watch-history.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('watch-history')
export class WatchHistoryController {
  constructor(private readonly watchHistoryService: WatchHistoryService) {}

  @UseGuards(JwtAuthGuard)
  @Post('progress')
  async updateProgress(@Req() req, @Body() body) {
    const userId = req.user.id;
    const { movieId, episodeId, progress, duration } = body;

    return this.watchHistoryService.updateProgress(
      userId,
      movieId,
      episodeId,
      progress,
      duration,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('continue')
  async getContinueWatching(@Req() req) {
    return this.watchHistoryService.getContinueWatching(req.user.id);
  }
}
