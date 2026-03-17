import { create } from 'zustand';
import type { Session, Message, CreateSessionData } from '@/types';
import { chatService } from '@/services/chat.service';

interface ChatState {
  currentSession: Session | null;
  messages: Message[];
  isLoading: boolean;
  isSending: boolean;
  error: string | null;
  
  createSession: (data: CreateSessionData) => Promise<Session>;
  endSession: (summary?: string, moodEnd?: number) => Promise<void>;
  fetchMessages: (sessionId: number) => Promise<void>;
  addMessage: (message: Message) => void;
  clearChat: () => void;
  setCurrentSession: (session: Session | null) => void;
  clearError: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  currentSession: null,
  messages: [],
  isLoading: false,
  isSending: false,
  error: null,

  createSession: async (data: CreateSessionData) => {
    set({ isLoading: true, error: null });
    try {
      const session = await chatService.createSession(data);
      set({ currentSession: session, messages: [], isLoading: false });
      return session;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Ошибка создания сессии';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  endSession: async (summary?: string, moodEnd?: number) => {
    const { currentSession } = get();
    if (!currentSession) return;
    
    set({ isLoading: true, error: null });
    try {
      const session = await chatService.endSession(currentSession.id, { summary, moodEnd });
      set({ currentSession: session, isLoading: false });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Ошибка завершения сессии';
      set({ error: message, isLoading: false });
    }
  },

  fetchMessages: async (sessionId: number) => {
    set({ isLoading: true, error: null });
    try {
      const messages = await chatService.getMessages(sessionId);
      set({ messages, isLoading: false });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Ошибка загрузки сообщений';
      set({ error: message, isLoading: false });
    }
  },

  addMessage: (message: Message) => {
    set((state) => ({
      messages: [...state.messages, message],
    }));
  },

  clearChat: () => {
    set({ currentSession: null, messages: [] });
  },

  setCurrentSession: (session: Session | null) => {
    set({ currentSession: session });
  },

  clearError: () => set({ error: null }),
}));

// Helper function to get state for use in callbacks
function get() {
  return useChatStore.getState();
}
