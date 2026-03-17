import { useGoalsStore } from '@/store/goalsStore';
import { useEffect } from 'react';

export function useGoals() {
  const {
    goals,
    currentGoal,
    isLoading,
    error,
    fetchGoals,
    fetchGoal,
    createGoal,
    updateGoal,
    deleteGoal,
    setCurrentGoal,
    clearError,
  } = useGoalsStore();

  return {
    goals,
    currentGoal,
    isLoading,
    error,
    fetchGoals,
    fetchGoal,
    createGoal,
    updateGoal,
    deleteGoal,
    setCurrentGoal,
    clearError,
  };
}

export function useGoalsLoader() {
  const { fetchGoals, goals, isLoading } = useGoalsStore();

  useEffect(() => {
    if (goals.length === 0) {
      fetchGoals();
    }
  }, [fetchGoals, goals.length]);

  return { goals, isLoading };
}
