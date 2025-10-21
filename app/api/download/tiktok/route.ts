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
  let url = searchParams.get('url');

  if (!url) {
    return new NextResponse('Missing video URL', { status: 400 });
  }

  try {
    // Clean and validate the TikTok URL
    const cleanUrl = new URL(url);
    cleanUrl.search = '';
    cleanUrl.hash = '';
    url = cleanUrl.toString().replace(/\/$/, ''); // Remove trailing slash
    
    // Basic validation for TikTok URL format
    if (!/https?:\/\/(www\.)?(tiktok\.com|vm\.tiktok\.com|vt\.tiktok\.com)/.test(url)) {
      return new NextResponse('Invalid TikTok URL. Please provide a valid TikTok video URL.', { status: 400 });
    }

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

    // Fetch the video content
    const videoResponse = await fetch(videoUrl);
    
    if (!videoResponse.ok) {
      throw new Error(`Failed to fetch video: ${videoResponse.statusText}`);
    }
    
    // Get the video content as a buffer
    const videoBuffer = await videoResponse.arrayBuffer();
    
    // Create a response with the video content
    const response = new NextResponse(videoBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'video/mp4',
        'Content-Disposition': `attachment; filename="tiktok-video-${Date.now()}.mp4"`,
        'Content-Length': videoBuffer.byteLength.toString(),
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      },
    });
    
    return response;
  } catch (error: any) {
    console.error('Error in TikTok download route:', error);
    const errorMessage = error?.message || 'Unknown error occurred';
    const statusCode = errorMessage.toLowerCase().includes('invalid') ? 400 : 500;
    return new NextResponse(
      `Error downloading TikTok video: ${errorMessage}`,
      { status: statusCode, headers: { 'Content-Type': 'text/plain' } }
    );
  }
}
