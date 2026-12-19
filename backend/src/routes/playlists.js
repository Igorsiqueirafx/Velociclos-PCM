const express = require('express');
const { metric } = require('@vercel/functions');
const { authMiddleware } = require('../middleware/auth');
const { logError } = require('../middleware/logger');
const router = express.Router();

module.exports = (playlistsRepo) => {
  router.get('/playlists', async (req, res) => {
    try {
      const data = await playlistsRepo.findAll({});
      res.json(data);
    } catch (error) {
      logError('playlists:list', error);
      res.status(500).json({ error: 'Failed to fetch playlists' });
    }
  });

  router.get('/youtube/channel-videos', async (req, res) => {
    const startedAt = Date.now();
    let outcome = 'error';

    try {
      const config = require('../../config');
      if (!config.YOUTUBE_API_KEY) {
        res.status(503).json({ error: 'YouTube API is not configured' });
        return;
      }

      async function fetchYouTube(endpoint, params) {
        const searchParams = new URLSearchParams({
          ...params,
          key: config.YOUTUBE_API_KEY,
        });
        const response = await fetch(`${config.YOUTUBE_API_BASE}/${endpoint}?${searchParams}`);
        const data = await response.json();

        if (!response.ok || data.error) {
          throw new Error(data.error?.message || `YouTube API responded with ${response.status}`);
        }

        return data;
      }

      async function getChannelPlaylists() {
        const playlists = [];
        let nextPageToken = null;

        do {
          const params = {
            part: 'snippet,contentDetails',
            channelId: config.YOUTUBE_CHANNEL_ID,
            maxResults: '50',
          };
          if (nextPageToken) params.pageToken = nextPageToken;

          const data = await fetchYouTube('playlists', params);
          playlists.push(...(data.items || []));
          nextPageToken = data.nextPageToken || null;
        } while (nextPageToken);

        return playlists.filter(
          (playlist) => !playlist.snippet?.title?.toUpperCase().includes('SHORTS')
        );
      }

      async function getPlaylistVideos(playlistId) {
        const videos = [];
        let nextPageToken = null;

        do {
          const params = {
            part: 'snippet,contentDetails',
            playlistId,
            maxResults: '50',
          };
          if (nextPageToken) params.pageToken = nextPageToken;

          const data = await fetchYouTube('playlistItems', params);
          videos.push(...(data.items || []));
          nextPageToken = data.nextPageToken || null;
        } while (nextPageToken);

        return videos.map((item) => ({
          videoId: item.contentDetails?.videoId || item.snippet?.resourceId?.videoId || '',
          title: item.snippet?.title || '',
          description: item.snippet?.description || '',
          thumbnail: item.snippet?.thumbnails?.medium?.url
            || item.snippet?.thumbnails?.default?.url
            || `https://img.youtube.com/vi/${item.contentDetails?.videoId}/mqdefault.jpg`,
          publishedAt: item.snippet?.publishedAt || '',
        }));
      }

      const playlists = await getChannelPlaylists();
      const videoArrays = await Promise.all(
        playlists.map((playlist) => getPlaylistVideos(playlist.id))
      );
      const seen = new Set();
      const videos = videoArrays
        .flat()
        .filter((video) => {
          if (!video.videoId || seen.has(video.videoId)) return false;
          seen.add(video.videoId);
          return true;
        })
        .sort((a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt));

      outcome = 'success';
      res.set('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=3600');
      res.json(videos);
    } catch (error) {
      logError('youtube:channel-videos', error);
      res.status(502).json({ error: 'Failed to fetch channel videos' });
    } finally {
      metric('youtube.channel_videos.requests', 1, { outcome });
      metric('youtube.channel_videos.duration_ms', Date.now() - startedAt, { outcome });
    }
  });

  router.post('/playlists/sync', authMiddleware, async (req, res) => {
    try {
      const config = require('../../config');
      const playlists = [];
      const playlistIds = config.PLAYLIST_IDS || [];

      for (const playlistId of playlistIds) {
        const url = `${config.YOUTUBE_API_BASE}/playlists?key=${config.YOUTUBE_API_KEY}&id=${playlistId}&maxResults=1&part=snippet,contentDetails`;
        const response = await fetch(url);
        const data = await response.json();

        if (data.items && data.items[0]) {
          const item = data.items[0];
          playlists.push({
            id: item.id,
            title: item.snippet?.title || '',
            description: item.snippet?.description || '',
            thumbnail: item.snippet?.thumbnails?.high?.url || item.snippet?.thumbnails?.default?.url || '',
            videoCount: item.contentDetails?.itemCount || 0,
          });
        }
      }

      for (const playlist of playlists) {
        await playlistsRepo.upsert(playlist);
      }

      res.json({ synced: playlists.length, playlists });
    } catch (error) {
      logError('playlists:sync', error);
      res.status(500).json({ error: 'Failed to sync playlists' });
    }
  });

  router.get('/playlist/:id/items', async (req, res) => {
    try {
      const config = require('../../config');
      const playlistId = req.params.id;
      const url = `${config.YOUTUBE_API_BASE}/playlistItems?key=${config.YOUTUBE_API_KEY}&playlistId=${encodeURIComponent(playlistId)}&maxResults=50&part=snippet,contentDetails`;
      const response = await fetch(url);
      const data = await response.json();

      const videos = (data.items || []).map((item) => ({
        videoId: item.contentDetails?.videoId || item.snippet?.resourceId?.videoId || '',
        title: item.snippet?.title || '',
        description: item.snippet?.description || '',
        thumbnail: item.snippet?.thumbnails?.medium?.url || `https://img.youtube.com/vi/${item.contentDetails?.videoId}/mqdefault.jpg`,
        publishedAt: item.snippet?.publishedAt || '',
      }));

      res.json(videos);
    } catch (error) {
      logError('playlists:items', error);
      res.status(500).json({ error: 'Failed to fetch playlist items' });
    }
  });

  return router;
};
