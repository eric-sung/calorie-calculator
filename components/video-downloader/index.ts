export * from './types';
import { VideoPlatform } from './types';
import { youtubeHandler, fetchYoutubeInfo } from './youtube-downloader';
import { tiktokHandler, fetchTiktokInfo } from './tiktok-downloader';
import { twitterHandler, fetchTwitterInfo } from './twitter-downloader';
import { otherHandler, fetchOtherInfo } from './other-downloader';

export * from './youtube-downloader';
export * from './tiktok-downloader';
export * from './twitter-downloader';
export * from './other-downloader';

export const handlers = {
  youtube: {
    handler: youtubeHandler,
    fetchInfo: fetchYoutubeInfo,
  },
  tiktok: {
    handler: tiktokHandler,
    fetchInfo: fetchTiktokInfo,
  },
  twitter: {
    handler: twitterHandler,
    fetchInfo: fetchTwitterInfo,
  },
  other: {
    handler: otherHandler,
    fetchInfo: fetchOtherInfo,
  },
} as const;

export const detectPlatform = (url: string): VideoPlatform | null => {
  for (const [platform, { handler }] of Object.entries(handlers)) {
    if (handler.pattern.test(url)) {
      return platform as VideoPlatform;
    }
  }
  return null;
};

export const getHandler = (platform: VideoPlatform) => {
  return handlers[platform];
};
