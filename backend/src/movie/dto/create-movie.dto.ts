export class CreateMovieDto {
  title: string;
  description: string;
  thumbnailUrl: string;
  trailerUrl?: string;
  type: 'MOVIE' | 'SERIES';
  releaseYear: number;
  duration?: number;
  genreIds?: string[]; // connect to existing genres
}
