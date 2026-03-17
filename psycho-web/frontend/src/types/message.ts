export interface Message {
  id: number;
  userId: string;
  goalId?: number;
  sessionId: number;
  role: 'user' | 'assistant' | 'system';
  content: string;
  tokens?: number;
  createdAt: string;
}

export interface SendMessageData {
  content: string;
  sessionId: number;
  goalId?: number;
}
