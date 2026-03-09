import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

@Injectable()
export class GenreService {
  constructor(private prisma: PrismaService) {}

  createGenre(dto: CreateGenreDto) {
    return this.prisma.genre.create({ data: dto });
  }

  getAllGenres() {
    return this.prisma.genre.findMany({ include: { movies: true } });
  }

  getGenreById(id: string) {
    return this.prisma.genre.findUnique({ where: { id }, include: { movies: true } });
  }

  async updateGenre(id: string, dto: UpdateGenreDto) {
    const genre = await this.prisma.genre.update({
      where: { id },
      data: dto,
    });
    if (!genre) throw new NotFoundException('Genre not found');
    return genre;
  }

  deleteGenre(id: string) {
    return this.prisma.genre.delete({ where: { id } });
  }
}
