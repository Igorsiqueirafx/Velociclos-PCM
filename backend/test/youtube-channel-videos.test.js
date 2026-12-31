const assert = require('node:assert/strict');
const express = require('express');
const createPlaylistsRoutes = require('../src/routes/playlists');

const configPath = require.resolve('../config');
const nativeFetch = global.fetch;

function apiResponse(data, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => data,
  };
}

async function withServer(run) {
  const app = express();
  app.use('/api', createPlaylistsRoutes({}));
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const { port } = server.address();

  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  }
}

async function testChannelVideosPaginationAndDeduplication() {
  const previousEnvironment = {
    apiKey: process.env.YOUTUBE_API_KEY,
    publicApiKey: process.env.NEXT_PUBLIC_YOUTUBE_API_KEY,
    channelId: process.env.YOUTUBE_CHANNEL_ID,
  };
  process.env.YOUTUBE_API_KEY = 'test-api-key';
  process.env.YOUTUBE_CHANNEL_ID = 'test-channel';
  delete process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  delete require.cache[configPath];

  const requests = [];
  global.fetch = async (input) => {
    const url = new URL(input);
    requests.push(url);
    assert.equal(url.searchParams.get('key'), 'test-api-key');

    if (url.pathname.endsWith('/playlists')) {
      if (!url.searchParams.has('pageToken')) {
        return apiResponse({
          items: [
            { id: 'playlist-one', snippet: { title: 'Lessons' } },
            { id: 'playlist-shorts', snippet: { title: 'Shorts' } },
          ],
          nextPageToken: 'playlist-page-two',
        });
      }
      return apiResponse({
        items: [{ id: 'playlist-two', snippet: { title: 'Analysis' } }],
      });
    }

    if (url.pathname.endsWith('/playlistItems')) {
      const playlistId = url.searchParams.get('playlistId');
      const pageToken = url.searchParams.get('pageToken');
      if (playlistId === 'playlist-one' && !pageToken) {
        return apiResponse({
          items: [{
            contentDetails: { videoId: 'video-one' },
            snippet: {
              title: 'Older lesson',
              publishedAt: '2024-01-01T00:00:00Z',
              thumbnails: { medium: { url: 'https://example.com/older.jpg' } },
            },
          }],
          nextPageToken: 'items-page-two',
        });
      }
      if (playlistId === 'playlist-one' && pageToken === 'items-page-two') {
        return apiResponse({
          items: [{
            contentDetails: { videoId: 'video-two' },
            snippet: { title: 'Newer lesson', publishedAt: '2025-01-01T00:00:00Z' },
          }],
        });
      }
      if (playlistId === 'playlist-two') {
        return apiResponse({
          items: [
            {
              contentDetails: { videoId: 'video-one' },
              snippet: { title: 'Duplicate lesson', publishedAt: '2024-01-01T00:00:00Z' },
            },
            {
              contentDetails: { videoId: 'video-three' },
              snippet: { title: 'Oldest lesson', publishedAt: '2023-01-01T00:00:00Z' },
            },
          ],
        });
      }
    }

    throw new Error(`Unexpected YouTube request: ${url.pathname}`);
  };

  try {
    await withServer(async (baseUrl) => {
      const response = await nativeFetch(`${baseUrl}/api/youtube/channel-videos`);
      assert.equal(response.status, 200);
      assert.equal(response.headers.get('cache-control'), 'public, s-maxage=1800, stale-while-revalidate=3600');
      const videos = await response.json();
      assert.deepEqual(videos.map((video) => video.videoId), ['video-two', 'video-one', 'video-three']);
      assert.equal(videos[1].title, 'Older lesson');
      assert.equal(requests.some((url) => url.searchParams.get('playlistId') === 'playlist-shorts'), false);
      assert.equal(requests.some((url) => url.searchParams.get('channelId') === 'test-channel'), true);
    });
    console.log('✓ channel video feed paginates, excludes Shorts, deduplicates, and sorts videos');
  } finally {
    global.fetch = nativeFetch;
    delete require.cache[configPath];
    if (previousEnvironment.apiKey === undefined) delete process.env.YOUTUBE_API_KEY;
    else process.env.YOUTUBE_API_KEY = previousEnvironment.apiKey;
    if (previousEnvironment.publicApiKey === undefined) delete process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
    else process.env.NEXT_PUBLIC_YOUTUBE_API_KEY = previousEnvironment.publicApiKey;
    if (previousEnvironment.channelId === undefined) delete process.env.YOUTUBE_CHANNEL_ID;
    else process.env.YOUTUBE_CHANNEL_ID = previousEnvironment.channelId;
  }
}

async function testMissingApiKey() {
  const previousApiKey = process.env.YOUTUBE_API_KEY;
  const previousPublicApiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  process.env.YOUTUBE_API_KEY = '';
  process.env.NEXT_PUBLIC_YOUTUBE_API_KEY = '';
  delete require.cache[configPath];
  global.fetch = async () => {
    throw new Error('YouTube should not be called without an API key');
  };

  try {
    await withServer(async (baseUrl) => {
      const response = await nativeFetch(`${baseUrl}/api/youtube/channel-videos`);
      assert.equal(response.status, 503);
      assert.deepEqual(await response.json(), { error: 'YouTube API is not configured' });
    });
    console.log('✓ channel video feed reports missing YouTube API configuration');
  } finally {
    global.fetch = nativeFetch;
    delete require.cache[configPath];
    if (previousApiKey === undefined) delete process.env.YOUTUBE_API_KEY;
    else process.env.YOUTUBE_API_KEY = previousApiKey;
    if (previousPublicApiKey === undefined) delete process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
    else process.env.NEXT_PUBLIC_YOUTUBE_API_KEY = previousPublicApiKey;
  }
}

async function runTests() {
  await testChannelVideosPaginationAndDeduplication();
  await testMissingApiKey();
}

runTests().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
