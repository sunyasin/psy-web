export interface Goal {
  id: number;
  userId: string;
  title: string;
  description?: string;
  status: 'active' | 'completed' | 'archived';
  progress: number;
  obstacles: {
    physical: string[];
    psychological: string[];
  };
  keyEvents: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateGoalData {
  title: string;
  description?: string;
}

export interface UpdateGoalData {
  title?: string;
  description?: string;
  status?: 'active' | 'completed' | 'archived';
  progress?: number;
  obstacles?: {
    physical: string[];
    psychological: string[];
  };
  keyEvents?: string[];
}
