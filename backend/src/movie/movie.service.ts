import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Injectable()
export class MovieService {
  constructor(private prisma: PrismaService) {}

  async createMovie(dto: CreateMovieDto) {
    return this.prisma.movie.create({
      data: {
        title: dto.title,
        description: dto.description,
        thumbnailUrl: dto.thumbnailUrl,
        trailerUrl: dto.trailerUrl,
        type: dto.type,
        releaseYear: dto.releaseYear,
        duration: dto.duration,
        genres: {
          connect: dto.genreIds?.map(id => ({ id })) || [],
        },
      },
      include: { genres: true },
    });
  }

  async getAllMovies() {
    return this.prisma.movie.findMany({
      include: { genres: true, episodes: true },
    });
  }

  async getMovieById(id: string) {
    const movie = await this.prisma.movie.findUnique({
      where: { id },
      include: { genres: true, episodes: true },
    });
    if (!movie) throw new NotFoundException('Movie not found');
    return movie;
  }

  async updateMovie(id: string, dto: UpdateMovieDto) {
    return this.prisma.movie.update({
      where: { id },
      data: {
        ...dto,
        genres: dto.genreIds
          ? { set: dto.genreIds.map(id => ({ id })) }
          : undefined,
      },
      include: { genres: true },
    });
  }

  async deleteMovie(id: string) {
    return this.prisma.movie.delete({ where: { id } });
  }
}
