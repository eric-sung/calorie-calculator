import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Helper function to extract video ID from Facebook URL
function getFacebookVideoId(url: string): string | null {
  const match = url.match(/(?:v=|v\/|video\/|embed\/|watch\?v=|\?v=)([^#\&\?\/]+)/);
  return match ? match[1] : null;
}

interface VideoQuality {
  quality: string;
  url: string;
  type: string;
  resolution: string;
  format: string;
  size?: string;
}

interface VideoInfo {
  title: string;
  thumbnail: string;
  duration: string;
  qualities: VideoQuality[];
}

async function getTikTokInfo(url: string): Promise<VideoInfo> {
  const response = await fetch(`https://api.tikmate.app/api/check?url=${encodeURIComponent(url)}`);
  const data = await response.json();
  
  if (!data.success) {
    throw new Error('Failed to fetch TikTok video info');
  }

  const videoInfo: VideoInfo = {
    title: data.title || 'TikTok Video',
    thumbnail: data.thumbnail || 'https://via.placeholder.com/480x360',
    duration: data.duration || '0:00',
    qualities: []
  };

  if (data.video) {
    videoInfo.qualities.push({
      quality: 'Original',
      url: data.video.download_url || data.video.play_url,
      type: 'video',
      resolution: data.video.width && data.video.height 
        ? `${data.video.width}x${data.video.height}` 
        : 'Original',
      format: 'MP4'
    });
  }

  if (data.music?.play_url) {
    videoInfo.qualities.push({
      quality: 'Audio',
      url: data.music.play_url,
      type: 'audio',
      resolution: 'Audio Only',
      format: 'MP3'
    });
  }

  return videoInfo;
}

async function getYouTubeInfo(url: string): Promise<VideoInfo> {
  // Using yt-dlp-js to get video info
  const response = await fetch(`https://youtube-dl.cyclic.app/info?url=${encodeURIComponent(url)}`);
  const data = await response.json();
  
  const videoInfo: VideoInfo = {
    title: data.title || 'YouTube Video',
    thumbnail: data.thumbnail || 'https://via.placeholder.com/480x360',
    duration: data.duration_string || '0:00',
    qualities: []
  };

  // Add video formats
  if (data.formats) {
    data.formats.forEach((format: any) => {
      if (format.url) {
        videoInfo.qualities.push({
          quality: format.format_note || format.ext.toUpperCase(),
          url: format.url,
          type: format.vcodec !== 'none' ? 'video' : 'audio',
          resolution: format.resolution || 'N/A',
          format: format.ext.toUpperCase(),
          size: format.filesize ? `${(format.filesize / (1024 * 1024)).toFixed(1)} MB` : undefined
        });
      }
    });
  }

  return videoInfo;
}

async function getInstagramInfo(url: string): Promise<VideoInfo> {
  const response = await fetch(`https://api.instagram.com/oembed/?url=${encodeURIComponent(url)}&maxwidth=480`);
  const data = await response.json();
  
  // For Instagram, we'll use a third-party service to get direct links
  const dlResponse = await fetch(`https://api.downloadgram.org/v1/download?url=${encodeURIComponent(url)}`);
  const dlData = await dlResponse.json();

  const videoInfo: VideoInfo = {
    title: data.title || 'Instagram Video',
    thumbnail: data.thumbnail_url || 'https://via.placeholder.com/480x360',
    duration: '0:00',
    qualities: []
  };

  if (dlData.video) {
    videoInfo.qualities.push({
      quality: 'Original',
      url: dlData.video,
      type: 'video',
      resolution: 'Original',
      format: 'MP4'
    });
  }

  return videoInfo;
}

async function getTwitterInfo(url: string): Promise<VideoInfo> {
  // Using twitfix API to get Twitter video info
  const response = await fetch(`https://twitfix.vercel.app/iframedvideo?url=${encodeURIComponent(url)}`);
  const data = await response.json();

  const videoInfo: VideoInfo = {
    title: data.tweetText || 'Twitter Video',
    thumbnail: data.thumbnail_url || 'https://via.placeholder.com/480x360',
    duration: '0:00',
    qualities: []
  };

  if (data.video) {
    videoInfo.qualities.push({
      quality: 'Original',
      url: data.video,
      type: 'video',
      resolution: 'Original',
      format: 'MP4'
    });
  }

  return videoInfo;
}

async function getFacebookInfo(url: string): Promise<VideoInfo> {
  // Using a public API to get Facebook video info
  const videoId = getFacebookVideoId(url);
  if (!videoId) {
    throw new Error('Invalid Facebook video URL');
  }

  const response = await fetch(`https://api.downvideo.net/download?url=${encodeURIComponent(url)}`);
  const data = await response.json();

  const videoInfo: VideoInfo = {
    title: data.title || 'Facebook Video',
    thumbnail: data.thumbnail || 'https://via.placeholder.com/480x360',
    duration: data.duration || '0:00',
    qualities: []
  };

  if (data.links && data.links.hd) {
    videoInfo.qualities.push({
      quality: 'HD',
      url: data.links.hd,
      type: 'video',
      resolution: '1280x720',
      format: 'MP4'
    });
  }

  if (data.links && data.links.sd) {
    videoInfo.qualities.push({
      quality: 'SD',
      url: data.links.sd,
      type: 'video',
      resolution: '640x360',
      format: 'MP4'
    });
  }

  return videoInfo;
}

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
    let videoInfo: VideoInfo;

    switch (platform.toLowerCase()) {
      case 'tiktok':
        videoInfo = await getTikTokInfo(videoUrl);
        break;
        
      case 'youtube':
      case 'youtu.be':
        videoInfo = await getYouTubeInfo(videoUrl);
        break;
        
      case 'instagram':
        videoInfo = await getInstagramInfo(videoUrl);
        break;

      case 'twitter':
      case 'x.com':
      case 'twitter.com':
        videoInfo = await getTwitterInfo(videoUrl);
        break;

      case 'facebook':
      case 'fb.watch':
      case 'fb.com':
      case 'facebook.com':
        videoInfo = await getFacebookInfo(videoUrl);
        break;
        
      default:
        throw new Error('Unsupported platform. Supported platforms: tiktok, youtube, instagram, twitter, facebook');
    }

    return NextResponse.json(videoInfo);
  } catch (error) {
    console.error('Error fetching video info:', error);
    return NextResponse.json(
      { error: 'Failed to fetch video information' },
      { status: 500 }
    );
  }
}
