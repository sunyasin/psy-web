import { useGoals, useGoalsLoader } from '@/hooks/useGoals';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/button';
import { Plus, Target, MoreVertical, Trash2 } from 'lucide-react';
import type { Goal } from '@/types';

export function Sidebar() {
  const { goals, setCurrentGoal, deleteGoal } = useGoals();
  const { isLoading } = useGoalsLoader();
  const { sidebarOpen, setCreateGoalModalOpen } = useUIStore();

  if (!sidebarOpen) return null;

  const handleGoalClick = (goal: Goal) => {
    setCurrentGoal(goal);
  };

  const handleDeleteGoal = async (e: React.MouseEvent, goalId: number) => {
    e.stopPropagation();
    if (confirm('Вы уверены, что хотите удалить эту цель?')) {
      await deleteGoal(goalId);
    }
  };

  return (
    <aside className="flex w-64 flex-col border-r bg-background">
      <div className="flex items-center justify-between border-b p-4">
        <h2 className="font-semibold">Мои цели</h2>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCreateGoalModalOpen(true)}
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {isLoading ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            Загрузка...
          </div>
        ) : goals.length === 0 ? (
          <div className="p-4 text-center text-sm text-muted-foreground">
            Нет целей. Создайте первую!
          </div>
        ) : (
          <div className="space-y-1">
            {goals.map((goal) => (
              <div
                key={goal.id}
                onClick={() => handleGoalClick(goal)}
                className="group flex cursor-pointer items-center justify-between rounded-lg p-3 hover:bg-accent"
              >
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-primary" />
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{goal.title}</span>
                    <span className="text-xs text-muted-foreground">
                      {goal.progress}% выполнено
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100"
                  onClick={(e) => handleDeleteGoal(e, goal.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
