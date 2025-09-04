
import React from 'react';
import { VideoCameraIcon, DownloadIcon } from './icons';

interface VideoPlayerProps {
  videoUrl: string | null;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoUrl }) => {
  if (!videoUrl) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-neutral-500 p-8 text-center">
        <VideoCameraIcon className="w-24 h-24 mb-4" />
        <h3 className="text-xl font-semibold text-neutral-300">Your video will appear here</h3>
        <p className="max-w-xs">Configure your settings and click "Generate Video" to start the magic.</p>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-4 p-4">
      <video
        src={videoUrl}
        controls
        autoPlay
        loop
        className="w-full max-w-full max-h-[calc(100vh-250px)] rounded-lg shadow-xl"
      >
        Your browser does not support the video tag.
      </video>
      <a
        href={videoUrl}
        download="generated-video.mp4"
        className="flex items-center justify-center gap-2 bg-brand-secondary text-white font-bold py-2 px-6 rounded-lg hover:bg-green-500 transition-colors duration-300"
      >
        <DownloadIcon className="w-5 h-5" />
        Download Video
      </a>
    </div>
  );
};

export default VideoPlayer;
