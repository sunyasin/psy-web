import { create } from 'zustand';

interface UIState {
  sidebarOpen: boolean;
  createGoalModalOpen: boolean;
  testModalOpen: boolean;
  moodModalOpen: boolean;
  currentMood: number | null;
  toasts: Toast[];
  
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setCreateGoalModalOpen: (open: boolean) => void;
  setTestModalOpen: (open: boolean) => void;
  setMoodModalOpen: (open: boolean) => void;
  setCurrentMood: (mood: number | null) => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

interface Toast {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
}

let toastId = 0;

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  createGoalModalOpen: false,
  testModalOpen: false,
  moodModalOpen: false,
  currentMood: null,
  toasts: [],

  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  
  setSidebarOpen: (open: boolean) => set({ sidebarOpen: open }),
  
  setCreateGoalModalOpen: (open: boolean) => set({ createGoalModalOpen: open }),
  
  setTestModalOpen: (open: boolean) => set({ testModalOpen: open }),
  
  setMoodModalOpen: (open: boolean) => set({ moodModalOpen: open }),
  
  setCurrentMood: (mood: number | null) => set({ currentMood: mood }),
  
  addToast: (toast: Omit<Toast, 'id'>) => {
    const id = `toast-${++toastId}`;
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }));
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 5000);
  },
  
  removeToast: (id: string) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },
}));
