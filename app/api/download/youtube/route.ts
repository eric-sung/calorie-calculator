import { NextResponse } from 'next/server';
import ytdl from 'ytdl-core';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const videoId = searchParams.get('id');

  if (!videoId) {
    return new NextResponse('Missing video ID', { status: 400 });
  }

  try {
    // Get video info
    const info = await ytdl.getInfo(videoId);
    const videoTitle = info.videoDetails.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
    
    // Get the highest quality format
    const format = ytdl.chooseFormat(info.formats, { quality: 'highest' });
    
    if (!format) {
      return new NextResponse('No suitable format found', { status: 400 });
    }

    // Set headers for streaming the video
    const headers = new Headers();
    headers.set('Content-Disposition', `attachment; filename="${videoTitle}.mp4"`);
    headers.set('Content-Type', 'video/mp4');

    // Stream the video
    const response = await fetch(format.url);
    if (!response.body) throw new Error('No response body');

    return new NextResponse(response.body, {
      headers,
    });

  } catch (error) {
    console.error('Error downloading video:', error);
    return new NextResponse('Error downloading video', { status: 500 });
  }
}
