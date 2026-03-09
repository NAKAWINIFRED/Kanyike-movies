import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';

@Injectable()
export class EpisodeService {
  constructor(private prisma: PrismaService) {}

  createEpisode(dto: CreateEpisodeDto) {
    return this.prisma.episode.create({ data: dto });
  }

  getAllEpisodes() {
    return this.prisma.episode.findMany({ include: { movie: true } });
  }

  getEpisodeById(id: string) {
    return this.prisma.episode.findUnique({ where: { id }, include: { movie: true } });
  }

  async updateEpisode(id: string, dto: UpdateEpisodeDto) {
    const episode = await this.prisma.episode.update({
      where: { id },
      data: dto,
    });
    if (!episode) throw new NotFoundException('Episode not found');
    return episode;
  }

  deleteEpisode(id: string) {
    return this.prisma.episode.delete({ where: { id } });
  }
}
