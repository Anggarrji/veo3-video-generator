
export const loadingMessages: string[] = [
  // FIX: Updated model name from "VEO3" to "VEO" for accuracy.
  "Initializing VEO model...",
  "Analyzing your creative prompt...",
  "Warming up the generation cores...",
  "Compositing initial frames...",
  "This can take a few minutes, good things come to those who wait!",
  "Rendering keyframes and transitions...",
  "Adding cinematic flair...",
  "Almost there, polishing the final cut...",
  "Finalizing audio sync...",
];

export const aspectRatios = ['16:9', '9:16'] as const;
export const resolutions = ['720p', '1080p'] as const;
export const durations = ['8s', '15s', '3m', '5m', '16m', '20m'] as const;
