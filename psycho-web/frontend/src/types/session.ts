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

export interface CreateSessionData {
  goalId?: number;
  sessionType?: 'PST' | 'CBT' | 'free' | 'crisis';
  moodStart?: number;
}

export interface EndSessionData {
  summary?: string;
  moodEnd?: number;
}
