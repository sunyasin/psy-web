import api from './api';
import type { Session, CreateSessionData, EndSessionData, Message, SendMessageData } from '@/types';

export const chatService = {
  // Sessions
  async createSession(data: CreateSessionData): Promise<Session> {
    const response = await api.post<Session>('/sessions', data);
    return response.data;
  },

  async getSession(id: number): Promise<Session> {
    const response = await api.get<Session>(`/sessions/${id}`);
    return response.data;
  },

  async endSession(id: number, data: EndSessionData): Promise<Session> {
    const response = await api.put<Session>(`/sessions/${id}/end`, data);
    return response.data;
  },

  async getActiveSession(): Promise<Session | null> {
    const response = await api.get<Session | null>('/sessions/active');
    return response.data;
  },

  // Messages
  async getMessages(sessionId: number): Promise<Message[]> {
    const response = await api.get<Message[]>(`/sessions/${sessionId}/messages`);
    return response.data;
  },

  async sendMessage(data: SendMessageData): Promise<Message> {
    const response = await api.post<Message>('/messages', data);
    return response.data;
  },

  async deleteMessage(id: number): Promise<void> {
    await api.delete(`/messages/${id}`);
  },
};
