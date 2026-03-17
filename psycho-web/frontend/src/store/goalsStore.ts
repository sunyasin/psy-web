import { create } from 'zustand';
import type { Goal, CreateGoalData, UpdateGoalData } from '@/types';
import { goalsService } from '@/services/goals.service';

interface GoalsState {
  goals: Goal[];
  currentGoal: Goal | null;
  isLoading: boolean;
  error: string | null;
  
  fetchGoals: () => Promise<void>;
  fetchGoal: (id: number) => Promise<void>;
  createGoal: (data: CreateGoalData) => Promise<Goal>;
  updateGoal: (id: number, data: UpdateGoalData) => Promise<void>;
  deleteGoal: (id: number) => Promise<void>;
  setCurrentGoal: (goal: Goal | null) => void;
  clearError: () => void;
}

export const useGoalsStore = create<GoalsState>((set, get) => ({
  goals: [],
  currentGoal: null,
  isLoading: false,
  error: null,

  fetchGoals: async () => {
    set({ isLoading: true, error: null });
    try {
      const goals = await goalsService.getAll();
      set({ goals, isLoading: false });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Ошибка загрузки целей';
      set({ error: message, isLoading: false });
    }
  },

  fetchGoal: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      const goal = await goalsService.getById(id);
      set({ currentGoal: goal, isLoading: false });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Ошибка загрузки цели';
      set({ error: message, isLoading: false });
    }
  },

  createGoal: async (data: CreateGoalData) => {
    set({ isLoading: true, error: null });
    try {
      const goal = await goalsService.create(data);
      set((state) => ({
        goals: [...state.goals, goal],
        isLoading: false,
      }));
      return goal;
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Ошибка создания цели';
      set({ error: message, isLoading: false });
      throw error;
    }
  },

  updateGoal: async (id: number, data: UpdateGoalData) => {
    set({ isLoading: true, error: null });
    try {
      const goal = await goalsService.update(id, data);
      set((state) => ({
        goals: state.goals.map((g) => (g.id === id ? goal : g)),
        currentGoal: state.currentGoal?.id === id ? goal : state.currentGoal,
        isLoading: false,
      }));
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Ошибка обновления цели';
      set({ error: message, isLoading: false });
    }
  },

  deleteGoal: async (id: number) => {
    set({ isLoading: true, error: null });
    try {
      await goalsService.delete(id);
      set((state) => ({
        goals: state.goals.filter((g) => g.id !== id),
        currentGoal: state.currentGoal?.id === id ? null : state.currentGoal,
        isLoading: false,
      }));
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : 'Ошибка удаления цели';
      set({ error: message, isLoading: false });
    }
  },

  setCurrentGoal: (goal: Goal | null) => set({ currentGoal: goal }),

  clearError: () => set({ error: null }),
}));
