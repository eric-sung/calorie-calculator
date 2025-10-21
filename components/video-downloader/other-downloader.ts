import { VideoSourceHandler, VideoInfo } from './types';

export const otherHandler: VideoSourceHandler = {
  pattern: /.*/,
  platform: 'other',
  extractId: (url: string) => {
    try {
      const urlObj = new URL(url);
      return urlObj.hostname + urlObj.pathname;
    } catch {
      return null;
    }
  },
  getInfoUrl: (id: string) => id,
  getDownloadUrl: (id: string) => id,
  getThumbnailUrl: () => '',
};

export const fetchOtherInfo = async (url: string): Promise<VideoInfo> => {
  return {
    url,
    title: 'Video from ' + new URL(url).hostname,
    thumbnail: '',
    downloadUrl: url,
    platform: 'other',
  };
};
