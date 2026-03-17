import api from './api';
import type { Test } from '@/types';

export interface MoodEntry {
  id: number;
  userId: string;
  goalId?: number;
  mood: number;
  note?: string;
  tags: string[];
  timestamp: string;
}

export interface GoalProgress {
  goalId: number;
  progress: number;
  sessionsCount: number;
  totalMessages: number;
  averageMood: number;
  trend: 'up' | 'down' | 'stable';
}

export interface MoodTrend {
  date: string;
  averageMood: number;
}

export interface AnalyticsSummary {
  totalSessions: number;
  totalMessages: number;
  averageMood: number;
  goalsProgress: GoalProgress[];
  moodTrend: MoodTrend[];
}

export const analyticsService = {
  async getGoalProgress(goalId: number): Promise<GoalProgress> {
    const response = await api.get<GoalProgress>(`/analytics/progress/${goalId}`);
    return response.data;
  },

  async getMoodTrend(days: number = 30): Promise<MoodTrend[]> {
    const response = await api.get<MoodTrend[]>('/analytics/mood-trend', {
      params: { days },
    });
    return response.data;
  },

  async getSessionSummary(sessionId: number): Promise<{ summary: string }> {
    const response = await api.get<{ summary: string }>(`/analytics/summary/${sessionId}`);
    return response.data;
  },

  async getMoodHistory(goalId?: number): Promise<MoodEntry[]> {
    const response = await api.get<MoodEntry[]>('/mood', {
      params: goalId ? { goalId } : undefined,
    });
    return response.data;
  },

  async trackMood(mood: number, note?: string, goalId?: number): Promise<MoodEntry> {
    const response = await api.post<MoodEntry>('/mood', { mood, note, goalId });
    return response.data;
  },

  async getTestResults(): Promise<Test[]> {
    const response = await api.get<Test[]>('/tests');
    return response.data;
  },

  async saveTestResult(test: Partial<Test>): Promise<Test> {
    const response = await api.post<Test>('/tests', test);
    return response.data;
  },

  async getFullAnalytics(): Promise<AnalyticsSummary> {
    const response = await api.get<AnalyticsSummary>('/analytics');
    return response.data;
  },
};
