import { VideoInfo, VideoSourceHandler } from './types';

export const twitterHandler: VideoSourceHandler = {
  pattern: /twitter\.com\/\w+\/status\/(\d+)/,
  platform: 'twitter',
  
  extractId(url: string): string | null {
    const match = url.match(this.pattern);
    return match ? match[1] : null;
  },
  
  getInfoUrl: (id: string): string => {
    return `https://twitter.com/i/status/${id}`;
  },
  
  getDownloadUrl: (id: string): string => {
    // In a real app, this would be your API endpoint for downloading Twitter videos
    return `/api/download/twitter?id=${id}`;
  },
  
  getThumbnailUrl: (id: string): string => {
    // Twitter doesn't provide direct thumbnail URLs, so we'll use a placeholder
    return `https://via.placeholder.com/600x300?text=Twitter+Video`;
  }
};

export const fetchTwitterInfo = async (url: string): Promise<VideoInfo> => {
  const tweetId = twitterHandler.extractId(url);
  if (!tweetId) {
    throw new Error('Invalid Twitter URL');
  }

  // In a real app, you would fetch actual tweet info from your API
  return {
    url: twitterHandler.getInfoUrl(tweetId),
    title: `Twitter Video (${tweetId})`,
    thumbnail: twitterHandler.getThumbnailUrl(tweetId),
    downloadUrl: twitterHandler.getDownloadUrl(tweetId),
    platform: 'twitter'
  };
};
