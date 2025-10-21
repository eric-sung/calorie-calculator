import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const videoUrl = searchParams.get('url');
  const platform = searchParams.get('platform');

  if (!videoUrl) {
    return NextResponse.json(
      { error: 'Video URL is required' },
      { status: 400 }
    );
  }

  if (!platform) {
    return NextResponse.json(
      { error: 'Platform is required' },
      { status: 400 }
    );
  }

  try {
    // For now, we'll return mock data
    // In a real implementation, you would call the appropriate API for each platform
    // For example: TikTok API, YouTube Data API, etc.
    
    // This is just a mock implementation
    const mockVideoInfo = {
      title: `Video from ${platform}`,
      thumbnail: 'https://via.placeholder.com/480x360',
      duration: '2:30',
      qualities: [
        {
          quality: '1080p',
          url: `/api/download/${platform}?url=${encodeURIComponent(videoUrl)}&quality=1080`,
          type: 'video',
          resolution: '1920x1080',
          format: 'MP4',
          size: '25.4 MB'
        },
        {
          quality: '720p',
          url: `/api/download/${platform}?url=${encodeURIComponent(videoUrl)}&quality=720`,
          type: 'video',
          resolution: '1280x720',
          format: 'MP4',
          size: '15.8 MB'
        },
        {
          quality: '480p',
          url: `/api/download/${platform}?url=${encodeURIComponent(videoUrl)}&quality=480`,
          type: 'video',
          resolution: '854x480',
          format: 'MP4',
          size: '8.2 MB'
        },
        {
          quality: 'Audio Only',
          url: `/api/download/${platform}?url=${encodeURIComponent(videoUrl)}&quality=audio`,
          type: 'audio',
          format: 'MP3',
          size: '3.7 MB'
        }
      ]
    };

    return NextResponse.json(mockVideoInfo);
  } catch (error) {
    console.error('Error fetching video info:', error);
    return NextResponse.json(
      { error: 'Failed to fetch video information' },
      { status: 500 }
    );
  }
}
