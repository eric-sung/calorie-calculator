import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return new NextResponse('Missing video URL', { status: 400 });
  }

  try {
    // Use a third-party API or implement your own logic to get TikTok video info
    // This is a placeholder response
    return NextResponse.json({
      success: true,
      data: {
        url,
        title: 'TikTok Video',
        thumbnail: 'https://via.placeholder.com/300x500?text=TikTok+Video',
        downloadUrl: `/api/download/tiktok?url=${encodeURIComponent(url)}`,
        platform: 'tiktok',
      }
    });
  } catch (error) {
    console.error('Error fetching TikTok video info:', error);
    return new NextResponse('Error fetching TikTok video info', { status: 500 });
  }
}
