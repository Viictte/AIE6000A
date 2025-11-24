export enum StoryMode {
  HERO = 'HERO',
  LESSON = 'LESSON',
}

export interface StoryOption {
  id: string;
  title: string;
  description: string;
  imagePrompt: string; // The base prompt for the scene
  scriptContext: string; // Detailed plot instructions for the LLM
}

export interface ComicPanel {
  id: number;
  imageUrl: string;
  caption: string;
  visualPrompt: string; // Stored to help with context-aware editing
}

export interface GeneratedContent {
  storyTitle: string;
  panels: ComicPanel[];
}

export interface LoadingState {
  status: 'idle' | 'uploading' | 'writing' | 'drawing' | 'complete' | 'error';
  message?: string;
  progress?: number; // 0 to 100
}