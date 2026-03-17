import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { config } from '../config';

let supabase: SupabaseClient;

export const getSupabase = (): SupabaseClient => {
  if (!supabase) {
    supabase = createClient(
      config.supabase.url,
      config.supabase.anonKey
    );
  }
  return supabase;
};

export const getServiceClient = (): SupabaseClient => {
  return createClient(
    config.supabase.url,
    config.supabase.serviceKey
  );
};

// Goals
export const goalsService = {
  async getAll(userId: string) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getById(id: number, userId: string) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(userId: string, goal: { title: string; description?: string }) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('goals')
      .insert({
        user_id: userId,
        title: goal.title,
        description: goal.description,
        status: 'active',
        progress: 0,
        obstacles: { physical: [], psychological: [] },
        key_events: [],
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async update(id: number, userId: string, updates: Record<string, unknown>) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('goals')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: number, userId: string) {
    const supabase = getSupabase();
    const { error } = await supabase
      .from('goals')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);
    
    if (error) throw error;
  },
};

// Sessions
export const sessionsService = {
  async getAll(userId: string) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('user_id', userId)
      .order('start_time', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getById(id: number, userId: string) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('id', id)
      .eq('user_id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  async getActive(userId: string) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('sessions')
      .select('*')
      .eq('user_id', userId)
      .eq('is_active', true)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data || null;
  },

  async create(userId: string, session: {
    goal_id?: number;
    session_type: string;
    mood_start?: number;
  }) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('sessions')
      .insert({
        user_id: userId,
        goal_id: session.goal_id,
        session_type: session.session_type,
        mood_start: session.mood_start,
        is_active: true,
        auto_detected: false,
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async end(id: number, userId: string, updates: {
    summary?: string;
    mood_end?: number;
  }) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('sessions')
      .update({
        ...updates,
        end_time: new Date().toISOString(),
        is_active: false,
      })
      .eq('id', id)
      .eq('user_id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Messages
export const messagesService = {
  async getBySession(sessionId: number, userId: string) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });
    
    if (error) throw error;
    return data;
  },

  async create(message: {
    user_id: string;
    goal_id?: number;
    session_id: number;
    role: string;
    content: string;
    tokens?: number;
  }) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('messages')
      .insert(message)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async delete(id: number, userId: string) {
    const supabase = getSupabase();
    const { error } = await supabase
      .from('messages')
      .delete()
      .eq('id', id)
      .eq('user_id', userId);
    
    if (error) throw error;
  },
};

// Tests
export const testsService = {
  async getAll(userId: string) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async create(test: {
    user_id: string;
    goal_id?: number;
    test_type: string;
    score?: number;
    answers: Record<string, number>;
    context: string;
  }) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('tests')
      .insert(test)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Mood
export const moodService = {
  async getHistory(userId: string, goalId?: number) {
    const supabase = getSupabase();
    let query = supabase
      .from('mood_tracking')
      .select('*')
      .eq('user_id', userId)
      .order('timestamp', { ascending: false });
    
    if (goalId) {
      query = query.eq('goal_id', goalId);
    }
    
    const { data, error } = await query;
    if (error) throw error;
    return data;
  },

  async track(userId: string, mood: {
    mood: number;
    note?: string;
    goal_id?: number;
  }) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('mood_tracking')
      .insert({
        user_id: userId,
        mood: mood.mood,
        note: mood.note,
        goal_id: mood.goal_id,
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Users
export const usersService = {
  async getById(id: string) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    return data;
  },

  async create(user: { id: string; email: string }) {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('users')
      .insert({
        id: user.id,
        email: user.email,
        language_code: 'ru',
        privacy_consent: false,
      })
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  async updateLastActive(id: string) {
    const supabase = getSupabase();
    const { error } = await supabase
      .from('users')
      .update({ last_active: new Date().toISOString() })
      .eq('id', id);
    
    if (error) throw error;
  },
};
