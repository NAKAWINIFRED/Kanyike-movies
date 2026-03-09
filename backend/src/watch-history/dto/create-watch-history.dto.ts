export class CreateWatchHistoryDto {
  userId: string;
  movieId: string;
  episodeId?: string;
  progress: number;
  completed?: boolean;
}
