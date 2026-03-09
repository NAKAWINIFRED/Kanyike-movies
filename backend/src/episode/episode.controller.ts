import { Controller, Post, Get, Param, Body, Put, Delete } from '@nestjs/common';
import { EpisodeService } from './episode.service';
import { CreateEpisodeDto } from './dto/create-episode.dto';
import { UpdateEpisodeDto } from './dto/update-episode.dto';


@Controller('episodes')
export class EpisodeController {
  constructor(private episodeService: EpisodeService) {}

  @Post()
  create(@Body() dto: CreateEpisodeDto) {
    return this.episodeService.createEpisode(dto);
  }

  @Get()
  findAll() {
    return this.episodeService.getAllEpisodes();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.episodeService.getEpisodeById(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: UpdateEpisodeDto) {
    return this.episodeService.updateEpisode(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.episodeService.deleteEpisode(id);
  }
}
