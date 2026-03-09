import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class WatchHistoryService {
  constructor(private prisma: PrismaService) {}

  async updateProgress(
    userId: string,
    movieId: string,
    episodeId: string | null,
    progress: number,
    duration: number,
  ) {
    const safeEpisodeId = episodeId || '';
    const completed = progress >= duration * 0.9;

    return this.prisma.watchHistory.upsert({
      where: {
        userId_movieId_episodeId: {
          userId,
          movieId,
          episodeId: safeEpisodeId,
        },
      },
      update: {
        progress,
        completed,
      },
      create: {
        userId,
        movieId,
        episodeId: safeEpisodeId,
        progress,
        completed,
      },
    });
  }

  async getContinueWatching(userId: string) {
    return this.prisma.watchHistory.findMany({
      where: {
        userId,
        completed: false,
      },
      include: {
        movie: true,
        episode: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });
  }
}
