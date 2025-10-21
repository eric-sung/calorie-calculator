import { NextResponse } from 'next/server';
import { Downloader } from '@tobyg74/tiktok-api-dl';

interface TikTokVideoResponse {
  status: 'success' | 'error';
  message?: string;
  result?: {
    type: 'video' | 'image';
    id: string;
    createTime: number;
    desc: string;
    video?: {
      playAddr: string[];
      downloadAddr: string[];
      cover: string[];
    };
    images?: string[];
    music?: {
      playUrl: string[];
      [key: string]: any;
    };
    [key: string]: any;
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return new NextResponse('Missing video URL', { status: 400 });
  }

  try {
    const result = await Downloader(url, { version: 'v1' }) as TikTokVideoResponse;
    
    if (result.status !== 'success' || !result.result) {
      throw new Error(result.message || 'No result from TikTok API');
    }

    // Get the video URL (using the first available source in this order)
    const videoUrl = result.result.video?.playAddr?.[0] || 
                    result.result.video?.downloadAddr?.[0] || 
                    (Array.isArray(result.result.images) ? result.result.images[0] : undefined);

    if (!videoUrl) {
      throw new Error('No video or image URL found in the response');
    }
    
    if (!videoUrl) {
      throw new Error('No video URL found in the response');
    }
    const videoTitle = `tiktok_${Date.now()}.mp4`;
    
    // Fetch the video
    const videoResponse = await fetch(videoUrl);
    if (!videoResponse.ok) {
      throw new Error('Failed to fetch video');
    }

    // Set headers for streaming the video
    const headers = new Headers();
    headers.set('Content-Disposition', `attachment; filename="${videoTitle}"`);
    headers.set('Content-Type', 'video/mp4');

    return new NextResponse(videoResponse.body, {
      headers,
    });
  } catch (error) {
    console.error('Error downloading TikTok video:', error);
    return new NextResponse('Error downloading TikTok video', { status: 500 });
  }
}
