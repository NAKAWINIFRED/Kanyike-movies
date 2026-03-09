import { Controller, Post, Get, Param, Body, Put, Delete } from '@nestjs/common';
import { GenreService } from './genre.service';
import { CreateGenreDto } from './dto/create-genre.dto';
import { UpdateGenreDto } from './dto/update-genre.dto';

@Controller('genres')
export class GenreController {
  constructor(private genreService: GenreService) {}

  @Post()
  create(@Body() dto: CreateGenreDto) {
    return this.genreService.createGenre(dto);
  }

  @Get()
  findAll() {
    return this.genreService.getAllGenres();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.genreService.getGenreById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateGenreDto) {
    return this.genreService.updateGenre(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.genreService.deleteGenre(id);
  }
}
