import { Controller, Post, Get, Param, Body, Put, Delete } from '@nestjs/common';
import { MovieService } from './movie.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

@Controller('movies')
export class MovieController {
  constructor(private movieService: MovieService) {}

  @Post()
  create(@Body() dto: CreateMovieDto) {
    return this.movieService.createMovie(dto);
  }

  @Get()
  findAll() {
    return this.movieService.getAllMovies();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.movieService.getMovieById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateMovieDto) {
    return this.movieService.updateMovie(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.movieService.deleteMovie(id);
  }
}
