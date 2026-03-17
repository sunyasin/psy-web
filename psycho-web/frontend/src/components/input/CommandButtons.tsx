import { Button } from '@/components/ui/button';
import { useUIStore } from '@/store/uiStore';
import { useChat } from '@/hooks/useChat';
import { useGoals } from '@/hooks/useGoals';
import { COMMAND_BUTTONS } from '@/utils/constants';

export function CommandButtons() {
  const { setTestModalOpen, setMoodModalOpen } = useUIStore();
  const { startChat, currentSession, endSession } = useChat();
  const { currentGoal } = useGoals();

  const handleCommand = async (commandId: string) => {
    switch (commandId) {
      case 'pst':
        if (!currentGoal) {
          alert('Пожалуйста, выберите цель из боковой панели');
          return;
        }
        await startChat('PST');
        break;
      case 'cbt':
        if (!currentGoal) {
          alert('Пожалуйста, выберите цель из боковой панели');
          return;
        }
        await startChat('CBT');
        break;
      case 'test':
        setTestModalOpen(true);
        break;
      case 'mood':
        setMoodModalOpen(true);
        break;
      case 'end':
        if (currentSession) {
          await endSession();
        }
        break;
    }
  };

  return (
    <div className="mb-2 flex flex-wrap gap-2">
      {COMMAND_BUTTONS.map((button) => (
        <Button
          key={button.id}
          variant="outline"
          size="sm"
          onClick={() => handleCommand(button.id)}
          title={button.description}
          disabled={button.id === 'end' && !currentSession}
        >
          {button.label}
        </Button>
      ))}
    </div>
  );
}
