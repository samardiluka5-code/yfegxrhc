
export interface Scene {
  id: string;
  sceneNumber: number;
  description: string;
  visualPrompt: string;
  imageUrl?: string;
  status: 'pending' | 'generating' | 'completed' | 'error';
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}

export type ImageSize = '1K' | '2K' | '4K';
export type AspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

export interface StoryboardConfig {
  imageSize: ImageSize;
  aspectRatio: AspectRatio;
}
