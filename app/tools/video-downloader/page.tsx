'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Download } from 'lucide-react';
import { detectPlatform, getHandler, VideoInfo, VideoPlatform } from '@/components/video-downloader';

export default function VideoDownloader() {
  const [videoUrl, setVideoUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [currentPlatform, setCurrentPlatform] = useState<VideoPlatform | null>(null);

  const fetchVideoInfo = async () => {
    if (!videoUrl.trim()) {
      setError('Please enter a valid URL');
      return;
    }

    const platform = detectPlatform(videoUrl);
    if (!platform) {
      setError('Unsupported URL. Please enter a valid YouTube, TikTok, or Twitter URL.');
      return;
    }

    setIsLoading(true);
    setError('');
    setVideoInfo(null);
    setCurrentPlatform(platform);

    try {
      const { fetchInfo } = getHandler(platform);
      const info = await fetchInfo(videoUrl);
      setVideoInfo(info);
    } catch (err) {
      setError('Failed to fetch video information. Please check the URL and try again.');
      console.error('Error fetching video info:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (!videoInfo) return;
    window.open(videoInfo.downloadUrl, '_blank');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Video Downloader</h1>
        <p className="text-muted-foreground mb-8">
          Download videos from YouTube, TikTok, and Twitter by pasting the URL below.
        </p>

        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex flex-col space-y-4">
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Paste video URL here..."
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  className="flex-1"
                  disabled={isLoading}
                />
                <Button 
                  onClick={fetchVideoInfo}
                  disabled={isLoading || !videoUrl.trim()}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    'Get Video'
                  )}
                </Button>
              </div>
              {error && <p className="text-sm text-red-500">{error}</p>}
            </div>
          </CardContent>
        </Card>

        {videoInfo && (
          <Card>
            <CardHeader>
              <CardTitle>Video Information</CardTitle>
              <CardDescription>Click download to get your video</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="aspect-video bg-muted rounded-md overflow-hidden">
                  <img 
                    src={videoInfo.thumbnail} 
                    alt={videoInfo.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-medium">{videoInfo.title}</h3>
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Source:</span> {videoInfo.platform.charAt(0).toUpperCase() + videoInfo.platform.slice(1)}
                  </p>
                  <div className="bg-muted p-3 rounded-md overflow-hidden">
                    <p className="text-xs font-mono text-muted-foreground break-all">
                      <span className="font-medium block mb-1 text-foreground">Direct Download Link:</span>
                      {videoInfo.downloadUrl}
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    <Button 
                      onClick={handleDownload}
                      className="flex-1"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download Video
                    </Button>
                    <Button 
                      variant="outline" 
                      onClick={() => {
                        navigator.clipboard.writeText(videoInfo.downloadUrl);
                        // You might want to add a toast notification here
                      }}
                      className="flex-1"
                    >
                      Copy Link
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mt-8 text-sm text-muted-foreground">
          <p className="font-medium mb-2">Supported platforms:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>YouTube (videos, shorts, live streams)</li>
            <li>TikTok (videos, reels, user videos)</li>
            <li>Twitter/X (videos, tweets with media)</li>
          </ul>
          <p className="mt-4 text-xs text-muted-foreground/70">
            Note: This is a demo interface. In a production environment, you would need to implement 
            server-side API endpoints to handle the actual video downloading due to CORS and platform restrictions.
            The download functionality is simulated for demonstration purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
