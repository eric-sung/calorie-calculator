import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { VideoInfo, VideoQuality } from "@/app/video-tools/types";
import Image from "next/image";

export function VideoInfoCard({
  videoInfo,
  onDownload,
  isLoading,
}: {
  videoInfo: VideoInfo;
  onDownload: (url: string) => void;
  isLoading: boolean;
}) {
  // Group qualities by type (video/audio)
  const videoQualities = videoInfo.qualities.filter((q) => q.type === 'video');
  const audioQualities = videoInfo.qualities.filter((q) => q.type === 'audio');

  // Format file size if it's a number (in bytes)
  const formatFileSize = (bytes?: number | string) => {
    if (!bytes) return '';
    
    const size = typeof bytes === 'string' ? parseInt(bytes) : bytes;
    if (isNaN(size)) return bytes;
    
    const units = ['B', 'KB', 'MB', 'GB'];
    let i = 0;
    let formattedSize = size;
    
    while (formattedSize >= 1024 && i < units.length - 1) {
      formattedSize /= 1024;
      i++;
    }
    
    return `${formattedSize.toFixed(1)} ${units[i]}`;
  };

  // Get total video duration in seconds
  const durationInSeconds = (duration: string) => {
    if (!duration) return 0;
    const parts = duration.split(':').map(Number);
    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }
    return parts[0] || 0;
  };

  // Calculate total duration in seconds
  const totalDuration = videoInfo.duration ? durationInSeconds(videoInfo.duration) : 0;
  const minutes = Math.floor(totalDuration / 60);
  const seconds = totalDuration % 60;
  const formattedDuration = videoInfo.duration || `${minutes}:${seconds.toString().padStart(2, '0')}`;

  // Calculate total size
  const totalSize = videoQualities.reduce((sum, q) => {
    if (q.size) {
      const sizeMatch = q.size.toString().match(/([\d.]+)\s*(B|KB|MB|GB)/i);
      if (sizeMatch) {
        const size = parseFloat(sizeMatch[1]);
        const unit = sizeMatch[2].toUpperCase();
        const multiplier = 
          unit === 'GB' ? 1024 * 1024 * 1024 :
          unit === 'MB' ? 1024 * 1024 :
          unit === 'KB' ? 1024 : 1;
        return sum + size * multiplier;
      }
    }
    return sum;
  }, 0);

  return (
    <Card className="w-full max-w-3xl mx-auto mt-6 overflow-hidden">
      <div className="relative">
        {videoInfo.thumbnail && (
          <div className="relative h-48 w-full bg-gray-100 overflow-hidden">
            <Image
              src={videoInfo.thumbnail}
              alt="Video thumbnail"
              fill
              className="object-cover"
              unoptimized
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h1 className="text-2xl font-bold mb-2 line-clamp-2">
                {videoInfo.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-200">
                {videoInfo.duration && (
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {formattedDuration}
                  </span>
                )}
                {totalSize > 0 && (
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                    {formatFileSize(totalSize)}
                  </span>
                )}
                {videoQualities.length > 0 && (
                  <span className="flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                    </svg>
                    {videoQualities.length} {videoQualities.length === 1 ? 'Quality' : 'Qualities'} Available
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      
      <CardContent className="p-0">
        {videoQualities.length > 0 && (
          <div className="border-t border-gray-100">
            <div className="px-6 py-3 bg-gray-50">
              <h3 className="text-sm font-medium text-gray-700">Video Quality</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {videoQualities.map((quality, index) => (
                <div key={`video-${index}`} className="px-6 py-3 hover:bg-gray-50 transition-colors">
                  <QualityButton
                    quality={quality}
                    onDownload={onDownload}
                    isLoading={isLoading}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {audioQualities.length > 0 && (
          <div className="border-t border-gray-100">
            <div className="px-6 py-3 bg-gray-50">
              <h3 className="text-sm font-medium text-gray-700">Audio Only</h3>
            </div>
            <div className="divide-y divide-gray-100">
              {audioQualities.map((quality, index) => (
                <div key={`audio-${index}`} className="px-6 py-3 hover:bg-gray-50 transition-colors">
                  <QualityButton
                    quality={quality}
                    onDownload={onDownload}
                    isLoading={isLoading}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function QualityButton({
  quality,
  onDownload,
  isLoading,
}: {
  quality: VideoQuality;
  onDownload: (url: string) => void;
  isLoading: boolean;
}) {
  const isVideo = quality.type === 'video';
  const isAudio = quality.type === 'audio';
  
  const getQualityBadge = () => {
    if (isVideo && quality.resolution) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          {quality.resolution}
        </span>
      );
    }
    if (isAudio) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
          {quality.format || 'AUDIO'}
        </span>
      );
    }
    return null;
  };

  return (
    <button
      onClick={() => onDownload(quality.url)}
      disabled={isLoading}
      className="w-full flex items-center justify-between group"
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-900 truncate">
            {quality.quality}
          </span>
          {getQualityBadge()}
        </div>
        
        <div className="mt-1 flex items-center text-xs text-gray-500 space-x-2">
          {quality.format && (
            <span className="inline-flex items-center">
              <svg className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isVideo ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12 6.5-12 6.5z" />
                )}
              </svg>
              {quality.format}
            </span>
          )}
          
          {quality.size && (
            <span className="inline-flex items-center">
              <svg className="h-3.5 w-3.5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
              {quality.size}
            </span>
          )}
        </div>
      </div>
      
      <div className="ml-4 flex-shrink-0">
        <div className="h-8 w-8 rounded-full flex items-center justify-center bg-gray-100 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
          {isLoading ? (
            <svg className="h-4 w-4 animate-spin text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
          )}
        </div>
      </div>
    </button>
  );
}
