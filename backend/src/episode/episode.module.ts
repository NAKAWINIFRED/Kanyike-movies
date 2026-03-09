import { Module } from '@nestjs/common';
import { EpisodeService } from './episode.service';
import { EpisodeController } from './episode.controller';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  controllers: [EpisodeController],
  providers: [EpisodeService, PrismaService],
})
export class EpisodeModule {}
