import { VideoInfo, VideoSourceHandler } from './types';

export const youtubeHandler: VideoSourceHandler = {
  pattern: /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/,
  platform: 'youtube',
  
  extractId: function(url: string): string | null {
    const match = url.match(this.pattern);
    return match ? match[1] : null;
  },
  
  getInfoUrl: (id: string): string => {
    return `https://www.youtube.com/watch?v=${id}`;
  },
  
  getDownloadUrl: (id: string): string => {
    return `/api/download/youtube?id=${id}`;
  },
  
  getThumbnailUrl: (id: string): string => {
    return `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
  }
};

export const fetchYoutubeInfo = async (url: string): Promise<VideoInfo> => {
  const videoId = youtubeHandler.extractId(url);
  if (!videoId) {
    throw new Error('Invalid YouTube URL');
  }

  try {
    // Fetch video info from YouTube
    const infoUrl = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
    const response = await fetch(infoUrl);
    
    if (!response.ok) {
      throw new Error('Failed to fetch video information');
    }
    
    const data = await response.json();
    
    return {
      url: youtubeHandler.getInfoUrl(videoId),
      title: data.title,
      thumbnail: youtubeHandler.getThumbnailUrl(videoId),
      downloadUrl: youtubeHandler.getDownloadUrl(videoId),
      platform: 'youtube',
      duration: data.duration,
      author: data.author_name
    };
  } catch (error) {
    console.error('Error fetching YouTube video info:', error);
    // Fallback to basic info if API fails
    return {
      url: youtubeHandler.getInfoUrl(videoId),
      title: `YouTube Video (${videoId})`,
      thumbnail: youtubeHandler.getThumbnailUrl(videoId),
      downloadUrl: youtubeHandler.getDownloadUrl(videoId),
      platform: 'youtube'
    };
  }
};
