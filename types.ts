export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  media?: {
    type: 'image' | 'video' | 'youtube';
    url: string;
  };
}

export interface Topic {
  id: number;
  title: string;
  prompt: string;
  iconName: string;
  color: string;
  relatedMedia?: {
    type: 'image' | 'video' | 'youtube';
    url: string;
  };
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}