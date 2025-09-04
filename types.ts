
export interface VideoConfig {
  prompt: string;
  imageFile: File | null;
  imagePreviewUrl: string | null;
  aspectRatio: '16:9' | '9:16';
  enableSound: boolean;
  resolution: '720p' | '1080p';
  duration: '8s' | '15s' | '3m' | '5m' | '16m' | '20m';
}
