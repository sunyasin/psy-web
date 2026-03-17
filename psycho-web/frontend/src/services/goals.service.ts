import api from './api';
import type { Goal, CreateGoalData, UpdateGoalData } from '@/types';

export const goalsService = {
  async getAll(): Promise<Goal[]> {
    const response = await api.get<Goal[]>('/goals');
    return response.data;
  },

  async getById(id: number): Promise<Goal> {
    const response = await api.get<Goal>(`/goals/${id}`);
    return response.data;
  },

  async create(data: CreateGoalData): Promise<Goal> {
    const response = await api.post<Goal>('/goals', data);
    return response.data;
  },

  async update(id: number, data: UpdateGoalData): Promise<Goal> {
    const response = await api.put<Goal>(`/goals/${id}`, data);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/goals/${id}`);
  },

  async updateProgress(id: number, progress: number): Promise<Goal> {
    const response = await api.patch<Goal>(`/goals/${id}/progress`, { progress });
    return response.data;
  },
};
