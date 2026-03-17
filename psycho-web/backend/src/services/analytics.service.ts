import { getSupabase } from './supabase.service';
import type { Goal, Session, MoodEntry } from '../types';

interface GoalProgress {
  goalId: number;
  progress: number;
  sessionsCount: number;
  totalMessages: number;
  averageMood: number;
  trend: 'up' | 'down' | 'stable';
}

interface MoodTrend {
  date: string;
  averageMood: number;
}

export const analyticsService = {
  async getGoalProgress(goalId: number, userId: string): Promise<GoalProgress> {
    const supabase = getSupabase();
    
    // Get goal
    const { data: goal } = await supabase
      .from('goals')
      .select('*')
      .eq('id', goalId)
      .eq('user_id', userId)
      .single();

    // Get sessions count
    const { count: sessionsCount } = await supabase
      .from('sessions')
      .select('*', { count: 'exact', head: true })
      .eq('goal_id', goalId)
      .eq('user_id', userId);

    // Get messages count
    const { count: totalMessages } = await supabase
      .from('messages')
      .select('*', { count: 'exact', head: true })
      .eq('goal_id', goalId)
      .eq('user_id', userId);

    // Get mood entries for this goal
    const { data: moodEntries } = await supabase
      .from('mood_tracking')
      .select('mood, timestamp')
      .eq('goal_id', goalId)
      .eq('user_id', userId)
      .order('timestamp', { ascending: true });

    // Calculate average mood
    let averageMood = 0;
    if (moodEntries && moodEntries.length > 0) {
      const sum = moodEntries.reduce((acc: number, entry: { mood: number }) => acc + entry.mood, 0);
      averageMood = Math.round((sum / moodEntries.length) * 10) / 10;
    }

    // Determine trend
    let trend: 'up' | 'down' | 'stable' = 'stable';
    if (moodEntries && moodEntries.length >= 2) {
      const recentMoods = moodEntries.slice(-3);
      const olderMoods = moodEntries.slice(0, Math.min(3, moodEntries.length - 3));
      
      const recentAvg = recentMoods.reduce((acc: number, e: { mood: number }) => acc + e.mood, 0) / recentMoods.length;
      const olderAvg = olderMoods.length > 0 
        ? olderMoods.reduce((acc: number, e: { mood: number }) => acc + e.mood, 0) / olderMoods.length
        : recentAvg;
      
      if (recentAvg > olderAvg + 0.5) trend = 'up';
      else if (recentAvg < olderAvg - 0.5) trend = 'down';
    }

    return {
      goalId,
      progress: goal?.progress || 0,
      sessionsCount: sessionsCount || 0,
      totalMessages: totalMessages || 0,
      averageMood,
      trend,
    };
  },

  async getMoodTrend(userId: string, days: number = 30): Promise<MoodTrend[]> {
    const supabase = getSupabase();
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data: moodEntries } = await supabase
      .from('mood_tracking')
      .select('mood, timestamp')
      .eq('user_id', userId)
      .gte('timestamp', startDate.toISOString())
      .order('timestamp', { ascending: true });

    if (!moodEntries || moodEntries.length === 0) {
      return [];
    }

    // Group by date
    const groupedByDate: Record<string, number[]> = {};
    moodEntries.forEach((entry: { mood: number; timestamp: string }) => {
      const date = entry.timestamp.split('T')[0];
      if (!groupedByDate[date]) {
        groupedByDate[date] = [];
      }
      groupedByDate[date].push(entry.mood);
    });

    // Calculate average for each date
    return Object.entries(groupedByDate).map(([date, moods]) => ({
      date,
      averageMood: Math.round((moods.reduce((a, b) => a + b, 0) / moods.length) * 10) / 10,
    }));
  },

  async getSessionSummary(sessionId: number, userId: string): Promise<string> {
    const supabase = getSupabase();
    
    const { data: messages } = await supabase
      .from('messages')
      .select('content, role')
      .eq('session_id', sessionId)
      .eq('user_id', userId)
      .order('created_at', { ascending: true });

    if (!messages || messages.length === 0) {
      return 'Нет сообщений в этой сессии.';
    }

    // Create a simple summary based on message count and first/last messages
    const userMessages = messages.filter((m: { role: string }) => m.role === 'user');
    const assistantMessages = messages.filter((m: { role: string }) => m.role === 'assistant');

    const summary = `Сессия включала ${userMessages.length} сообщений от пользователя и ${assistantMessages.length} ответов от ассистента.`;

    return summary;
  },

  async getFullAnalytics(userId: string) {
    const supabase = getSupabase();
    
    // Get all sessions
    const { data: sessions } = await supabase
      .from('sessions')
      .select('*')
      .eq('user_id', userId);

    // Get all messages
    const { count: totalMessages } = await supabase
      .from('messages')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    // Get all mood entries
    const { data: moodEntries } = await supabase
      .from('mood_tracking')
      .select('mood')
      .eq('user_id', userId);

    let averageMood = 0;
    if (moodEntries && moodEntries.length > 0) {
      const sum = moodEntries.reduce((acc: number, entry: { mood: number }) => acc + entry.mood, 0);
      averageMood = Math.round((sum / moodEntries.length) * 10) / 10;
    }

    // Get goals progress
    const { data: goals } = await supabase
      .from('goals')
      .select('id')
      .eq('user_id', userId);

    const goalsProgress = await Promise.all(
      (goals || []).map(async (goal: { id: number }) => 
        this.getGoalProgress(goal.id, userId)
      )
    );

    const moodTrend = await this.getMoodTrend(userId);

    return {
      totalSessions: sessions?.length || 0,
      totalMessages: totalMessages || 0,
      averageMood,
      goalsProgress,
      moodTrend,
    };
  },
};
