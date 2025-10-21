export type VideoPlatform = 'youtube' | 'tiktok' | 'twitter' | 'other';

export interface VideoInfo {
  url: string;
  title: string;
  thumbnail: string;
  downloadUrl: string;
  platform: VideoPlatform;
  duration?: number;
  author?: string;
  description?: string;
  views?: number;
  uploadDate?: string;
}

export interface VideoSourceHandler {
  pattern: RegExp;
  platform: VideoPlatform;
  extractId: (url: string) => string | null;
  getInfoUrl: (id: string) => string;
  getDownloadUrl: (id: string) => string;
  getThumbnailUrl: (id: string) => string;
}
