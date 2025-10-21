'use client';

import { Card } from '@/components/ui/card';
import Link from 'next/link';

type DownloaderType = 'tiktok' | 'youtube' | 'instagram' | 'twitter' | 'facebook';

interface VideoTool {
  name: string;
  slug: DownloaderType;
  description: string;
  icon: string;
  placeholder: string;
  pattern: string;
  title: string;
}

const videoTools: VideoTool[] = [
  {
    name: 'TikTok Downloader',
    slug: 'tiktok',
    description: 'Download videos from TikTok without watermark',
    icon: '🎵',
    placeholder: 'https://www.tiktok.com/@username/video/1234567890',
    pattern: '^https?://(www\.|vm\.|vt\.)?tiktok\.com',
    title: 'Enter a valid TikTok video URL',
  },
  {
    name: 'YouTube Downloader',
    slug: 'youtube',
    description: 'Download videos from YouTube in various formats',
    icon: '▶️',
    placeholder: 'https://www.youtube.com/watch?v=...',
    pattern: '^(https?\\://)?(www\\.)?(youtube\\.com|youtu\\.?be)\\/.+$',
    title: 'Enter a valid YouTube URL',
  },
  {
    name: 'Instagram Downloader',
    slug: 'instagram',
    description: 'Download photos and videos from Instagram',
    icon: '📸',
    placeholder: 'https://www.instagram.com/p/ABC123/',
    pattern: 'https?://(www\\.)?instagram\\.com/(p|reel|tv)/[a-zA-Z0-9_-]+',
    title: 'Enter a valid Instagram post/reel URL',
  },
  {
    name: 'Twitter Downloader',
    slug: 'twitter',
    description: 'Download videos from Twitter (X)',
    icon: '🐦',
    placeholder: 'https://twitter.com/username/status/1234567890',
    pattern: 'https?://(?:www\\.)?(?:twitter|x)\\.com/\\w+/status/\\d+',
    title: 'Enter a valid Twitter (X) status URL',
  },
  {
    name: 'Facebook Downloader',
    slug: 'facebook',
    description: 'Download videos from Facebook',
    icon: '👍',
    placeholder: 'https://www.facebook.com/.../videos/...',
    pattern: 'https?://(?:www\\.)?(?:facebook|fb\.watch|fb\.com)\\/(?:[^/]+\\/videos\\/|video\.php\?v=|watch/\?v=|share/\?v=)([0-9]+)',
    title: 'Enter a valid Facebook video URL',
  },
];

export default function VideoToolsPage() {

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Video Downloaders</h1>
      <p className="text-gray-600 mb-8">
        Select a platform and paste the video URL to download.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videoTools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/video-tools/${tool.slug}`}
            className="block hover:scale-105 transition-transform duration-200"
          >
            <Card className="h-full p-6 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{tool.icon}</div>
              <h2 className="text-xl font-semibold mb-2">{tool.name}</h2>
              <p className="text-gray-600">{tool.description}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
