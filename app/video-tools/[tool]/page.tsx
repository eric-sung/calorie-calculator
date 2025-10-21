'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { videoTools } from '../videoTools';
import type { DownloaderType, VideoInfo } from '../types';
import { VideoInfoCard } from '@/components/video-tools/VideoInfoCard';

export default function VideoToolPage({ params }: { params: { tool: string } }) {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingInfo, setIsFetchingInfo] = useState(false);
  const [error, setError] = useState('');
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  
  const tool = videoTools.find(t => t.slug === params.tool) as (typeof videoTools[0] | undefined);

  useEffect(() => {
    // Redirect to main tools page if tool is not found
    if (!tool) {
      router.push('/video-tools');
    }
  }, [tool, router]);

  if (!tool) {
    return null; // Will redirect in useEffect
  }

  const fetchVideoInfo = async () => {
    if (!url) return;
    
    setIsFetchingInfo(true);
    setError('');
    setVideoInfo(null);
    
    try {
      const response = await fetch(`/api/video/info?url=${encodeURIComponent(url)}&platform=${tool.slug}`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch video information');
      }
      
      setVideoInfo(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch video information';
      setError(errorMessage);
      console.error('Error fetching video info:', err);
    } finally {
      setIsFetchingInfo(false);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchVideoInfo();
  };
  
  const handleDownload = async (downloadUrl: string) => {
    setIsLoading(true);
    try {
      // Open the download URL in a new tab
      window.open(downloadUrl, '_blank');
    } catch (err) {
      setError('Failed to start download. Please try again.');
      console.error('Download error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/video-tools" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
        ← Back to all tools
      </Link>
      
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <div className="text-4xl mb-4">{tool.icon}</div>
        <h1 className="text-3xl font-bold mb-2">{tool.name}</h1>
        <p className="text-gray-600 mb-8">{tool.description}</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="video-url" className="block text-sm font-medium text-gray-700 mb-1">
              Video URL
            </label>
            <Input
              id="video-url"
              type="url"
              required
              pattern={tool.pattern}
              title={tool.title}
              placeholder={tool.placeholder}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full"
            />
          </div>
          
          {error && (
            <div className="text-red-500 text-sm">{error}</div>
          )}
          
          <Button 
            type="submit" 
            disabled={isLoading || isFetchingInfo || !url}
            className="w-full"
          >
            {isFetchingInfo ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Fetching video info...
              </>
            ) : isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Preparing download...
              </>
            ) : (
              'Get Video Info'
            )}
          </Button>
        </form>
        
        {isFetchingInfo && (
          <div className="mt-6 text-center py-8">
            <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2 text-blue-500" />
            <p className="text-gray-600">Fetching video information...</p>
          </div>
        )}
        
        {error && (
          <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-md">
            <p className="font-medium">Error</p>
            <p>{error}</p>
            <Button 
              variant="outline" 
              size="sm" 
              className="mt-2"
              onClick={fetchVideoInfo}
              disabled={isFetchingInfo}
            >
              {isFetchingInfo ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              Try Again
            </Button>
          </div>
        )}
        
        {videoInfo && !isFetchingInfo && (
          <VideoInfoCard 
            videoInfo={videoInfo} 
            onDownload={handleDownload} 
            isLoading={isLoading} 
          />
        )}
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h3 className="font-medium mb-2">How to use:</h3>
          <ol className="list-decimal pl-5 space-y-1 text-gray-600">
            <li>Copy the video URL from {tool.name}</li>
            <li>Paste it in the input above</li>
            <li>Click &quot;Get Video Info&quot; to see available qualities</li>
            <li>Choose your preferred quality to download</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
