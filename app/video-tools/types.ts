export type DownloaderType = 'tiktok' | 'youtube' | 'instagram' | 'twitter' | 'facebook';

export interface VideoTool {
  name: string;
  slug: DownloaderType;
  description: string;
  icon: string;
  placeholder: string;
  pattern: string;
  title: string;
}

export interface VideoQuality {
  quality: string;
  url: string;
  type: 'video' | 'audio';
  size?: string;
  resolution?: string;
  format?: string;
}

export interface VideoInfo {
  title: string;
  thumbnail: string;
  duration: string;
  qualities: VideoQuality[];
  error?: string;
}
