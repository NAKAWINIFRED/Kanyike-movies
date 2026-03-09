import VideoPlayer from '@/components/VideoPlayer';

interface PageProps {
  params: {
    episodeId: string;
  };
}

async function getEpisode(episodeId: string) {
  const res = await fetch(
    `http://localhost:3000/episode/${episodeId}`,
    { cache: 'no-store' }
  );

  if (!res.ok) {
    throw new Error('Failed to fetch episode');
  }

  return res.json();
}

export default async function WatchPage({ params }: PageProps) {
  const episode = await getEpisode(params.episodeId);

  return (
    <div style={{ padding: 40 }}>
      <h1>{episode.title}</h1>

      <VideoPlayer src={episode.videoUrl} />
    </div>
  );
}
