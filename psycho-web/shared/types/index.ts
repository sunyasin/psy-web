// Shared types between frontend and backend

export interface User {
  id: string;
  email: string;
  username?: string;
  firstName?: string;
  lastName?: string;
  languageCode: string;
  privacyConsent: boolean;
  createdAt: string;
  lastActive: string;
}

export interface Goal {
  id: number;
  userId: string;
  title: string;
  description?: string;
  status: 'active' | 'completed' | 'archived';
  progress: number;
  obstacles: {
    physical: string[];
    psychological: string[];
  };
  keyEvents: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Session {
  id: number;
  userId: string;
  goalId?: number;
  startTime: string;
  endTime?: string;
  summary?: string;
  moodStart?: number;
  moodEnd?: number;
  sessionType: 'PST' | 'CBT' | 'free' | 'crisis';
  autoDetected: boolean;
  isActive: boolean;
}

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

export interface Test {
  id: number;
  userId: string;
  goalId?: number;
  testType: 'PHQ9' | 'GAD7' | 'custom';
  score?: number;
  answers: Record<string, number>;
  results?: Record<string, unknown>;
  context: 'initial' | 'progress_check' | 'final';
  completedAt: string;
}

export interface MoodEntry {
  id: number;
  userId: string;
  goalId?: number;
  mood: number;
  note?: string;
  tags: string[];
  timestamp: string;
}

// API Response types
export interface AuthResponse {
  token: string;
  user: User;
}

export interface ApiError {
  error: string;
  details?: unknown;
}
