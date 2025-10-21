import { VideoInfo, VideoSourceHandler } from './types';

export const tiktokHandler: VideoSourceHandler = {
  pattern: /(?:tiktok\.com\/.+\/video\/|vm\.tiktok\.com\/)(\d+)/,
  platform: 'tiktok',
  
  extractId(url: string): string | null {
    const match = url.match(this.pattern);
    return match ? match[1] : null;
  },
  
  getInfoUrl: (id: string): string => {
    return `https://www.tiktok.com/@tiktok/video/${id}`;
  },
  
  getDownloadUrl: (url: string): string => {
    return `/api/download/tiktok?url=${encodeURIComponent(url)}`;
  },
  
  getThumbnailUrl: (id: string): string => {
    return `https://via.placeholder.com/300x500?text=TikTok+Video`;
  }
};

export const fetchTiktokInfo = async (url: string): Promise<VideoInfo> => {
  try {
    const response = await fetch(`/api/tiktok/info?url=${encodeURIComponent(url)}`);
    
    if (!response.ok) {
      throw new Error('Failed to fetch video info');
    }

    const data = await response.json();
    
    if (!data.success) {
      throw new Error('Failed to fetch video info');
    }

    return {
      ...data.data,
      platform: 'tiktok' as const,
    };
  } catch (error) {
    console.error('Error fetching TikTok video info:', error);
    // Fallback to basic info if API fails
    const videoId = tiktokHandler.extractId(url);
    return {
      url: tiktokHandler.getInfoUrl(videoId || ''),
      title: `TikTok Video (${videoId || 'unknown'})`,
      thumbnail: tiktokHandler.getThumbnailUrl(''),
      downloadUrl: tiktokHandler.getDownloadUrl(url),
      platform: 'tiktok'
    };
  }
};
