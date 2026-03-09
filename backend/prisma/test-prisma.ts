import 'dotenv/config';
import { PrismaClient } from '@prisma/client';


const prisma = new PrismaClient();

async function main() {
  console.log('🚀 Starting test...\n');

  // 1️⃣ Create User
  const user = await prisma.user.create({
    data: {
      email: `test${Date.now()}@example.com`,
      password: 'hashedpassword',
    },
  });

  console.log('✅ User created:', user);

  // 2️⃣ Create Genre
  const genre = await prisma.genre.create({
    data: {
      name: `Action-${Date.now()}`,
    },
  });

  console.log('✅ Genre created:', genre);

  // 3️⃣ Create Movie
  const movie = await prisma.movie.create({
    data: {
      title: 'Test Movie',
      description: 'This is a test movie',
      thumbnailUrl: 'https://example.com/thumb.jpg',
      trailerUrl: 'https://example.com/trailer.mp4',
      type: 'SERIES', // or 'MOVIE'
      releaseYear: 2024,
      duration: 120,
      genres: {
        connect: { id: genre.id },
      },
    },
  });

  console.log('✅ Movie created:', movie);

  // 4️⃣ Create Episode (only makes sense if SERIES)
  const episode = await prisma.episode.create({
    data: {
      title: 'Episode 1',
      episodeNumber: 1,
      duration: 45,
      videoUrl: 'https://example.com/video.mp4',
      movieId: movie.id,
    },
  });

  console.log('✅ Episode created:', episode);

  // 5️⃣ Create Watch History
  const watchHistory = await prisma.watchHistory.create({
    data: {
      userId: user.id,
      movieId: movie.id,
      episodeId: episode.id,
      progress: 20,
      completed: false,
    },
  });

  console.log('✅ WatchHistory created:', watchHistory);

  console.log('\n🎉 ALL TESTS SUCCESSFUL 🎉');
}

main()
  .catch((error) => {
    console.error('❌ Error:', error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
