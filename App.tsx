
import React, { useState, useCallback, useEffect } from 'react';
import { VideoConfig } from './types';
import { generateVideoFromPrompt } from './services/geminiService';
import Header from './components/Header';
import ConfigPanel from './components/ConfigPanel';
import VideoPlayer from './components/VideoPlayer';
import Loader from './components/Loader';
import { loadingMessages } from './constants';

const App: React.FC = () => {
  const [config, setConfig] = useState<VideoConfig>({
    prompt: 'A cinematic shot of a futuristic city with flying cars at sunset, high detail.',
    imageFile: null,
    imagePreviewUrl: null,
    aspectRatio: '16:9',
    enableSound: true,
    resolution: '1080p',
    duration: '8s',
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>(loadingMessages[0]);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleConfigChange = useCallback((newConfig: Partial<VideoConfig>) => {
    setConfig(prev => ({ ...prev, ...newConfig }));
  }, []);

  const handleGenerateVideo = async () => {
    if (!config.prompt) {
      setError('Prompt cannot be empty.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setGeneratedVideoUrl(null);

    try {
      const videoBlob = await generateVideoFromPrompt(config.prompt, config.imageFile);
      const videoUrl = URL.createObjectURL(videoBlob);
      setGeneratedVideoUrl(videoUrl);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during video generation.');
    } finally {
      setIsLoading(false);
    }
  };
  
  useEffect(() => {
    // FIX: Replaced NodeJS.Timeout with ReturnType<typeof setInterval> for browser compatibility.
    let interval: ReturnType<typeof setInterval>;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingMessage(prev => {
          const currentIndex = loadingMessages.indexOf(prev);
          const nextIndex = (currentIndex + 1) % loadingMessages.length;
          return loadingMessages[nextIndex];
        });
      }, 3000);
    }
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isLoading]);

  return (
    <div className="min-h-screen bg-neutral-900 font-sans text-neutral-100 flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2">
          <ConfigPanel 
            config={config} 
            onConfigChange={handleConfigChange}
            onGenerate={handleGenerateVideo}
            isLoading={isLoading} 
          />
        </div>
        <div className="lg:col-span-3 flex flex-col bg-neutral-800 rounded-2xl p-4 md:p-6 shadow-2xl">
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neutral-200">Generated Video</h2>
          {error && (
            <div className="bg-brand-danger/20 border border-brand-danger text-brand-danger px-4 py-3 rounded-lg relative" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}
          <div className="flex-grow flex items-center justify-center rounded-lg bg-black/50 overflow-hidden">
            {isLoading ? (
              <Loader message={loadingMessage} />
            ) : (
              <VideoPlayer videoUrl={generatedVideoUrl} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
