import { DownloaderType } from './types';

export const videoTools = [
  {
    name: 'TikTok Downloader',
    slug: 'tiktok' as DownloaderType,
    description: 'Download videos from TikTok without watermark',
    icon: '🎵',
    placeholder: 'https://www.tiktok.com/@username/video/1234567890',
    pattern: '^https?://(www\.|vm\.|vt\.)?tiktok\.com',
    title: 'Enter a valid TikTok video URL',
  },
  {
    name: 'YouTube Downloader',
    slug: 'youtube' as DownloaderType,
    description: 'Download videos from YouTube in various formats',
    icon: '▶️',
    placeholder: 'https://www.youtube.com/watch?v=...',
    pattern: '^(https?\\://)?(www\\.)?(youtube\\.com|youtu\\.?be)\\/.+$',
    title: 'Enter a valid YouTube URL',
  },
  {
    name: 'Instagram Downloader',
    slug: 'instagram' as DownloaderType,
    description: 'Download photos and videos from Instagram',
    icon: '📸',
    placeholder: 'https://www.instagram.com/p/ABC123/',
    pattern: 'https?://(www\\.)?instagram\\.com/(p|reel|tv)/[a-zA-Z0-9_-]+',
    title: 'Enter a valid Instagram post/reel URL',
  },
  {
    name: 'Twitter Downloader',
    slug: 'twitter' as DownloaderType,
    description: 'Download videos from Twitter (X)',
    icon: '🐦',
    placeholder: 'https://twitter.com/username/status/1234567890',
    pattern: 'https?://(?:www\\.)?(?:twitter|x)\\.com/\\w+/status/\\d+',
    title: 'Enter a valid Twitter (X) status URL',
  },
  {
    name: 'Facebook Downloader',
    slug: 'facebook' as DownloaderType,
    description: 'Download videos from Facebook',
    icon: '👍',
    placeholder: 'https://www.facebook.com/.../videos/...',
    pattern: 'https?://(?:www\\.)?(?:facebook|fb\\.watch|fb\\.com)\\/(?:[^/]+\\/videos\\/|video\\.php\\?v=|watch/\?v=|share/\?v=)([0-9]+)',
    title: 'Enter a valid Facebook video URL',
  },
];
