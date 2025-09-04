
import { GoogleGenAI } from "@google/genai";

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      if (!base64) {
        reject(new Error("Failed to read file as base64."));
      } else {
        resolve(base64);
      }
    };
    reader.onerror = (error) => reject(error);
  });
};

export const generateVideoFromPrompt = async (prompt: string, imageFile: File | null): Promise<Blob> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }
  
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  let imagePayload;
  if (imageFile) {
    const base64String = await fileToBase64(imageFile);
    imagePayload = {
      imageBytes: base64String,
      mimeType: imageFile.type,
    };
  }

  // The model used here is the latest available as per documentation.
  // Other config options like aspectRatio, resolution, sound, duration are not yet supported by the API.
  let operation = await ai.models.generateVideos({
    model: 'veo-2.0-generate-001',
    prompt,
    ...(imagePayload && { image: imagePayload }),
    config: {
      numberOfVideos: 1
    }
  });

  // Polling every 10 seconds until the operation is done.
  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

  if (!downloadLink) {
    throw new Error("Video generation succeeded, but no download link was found.");
  }

  // Fetch the video file. The API key must be appended to the URI.
  const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  if (!videoResponse.ok) {
    throw new Error(`Failed to download the generated video. Status: ${videoResponse.statusText}`);
  }

  return videoResponse.blob();
};
