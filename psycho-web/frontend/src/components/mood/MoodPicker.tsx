import { useState } from 'react';
import { useUIStore } from '@/store/uiStore';
import { analyticsService } from '@/services/analytics.service';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { MOOD_LEVELS } from '@/utils/constants';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

export function MoodPicker() {
  const { moodModalOpen, setMoodModalOpen } = useUIStore();
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (selectedMood === null) return;

    setIsLoading(true);
    try {
      await analyticsService.trackMood(selectedMood, note || undefined);
      setSelectedMood(null);
      setNote('');
      setMoodModalOpen(false);
    } catch (error) {
      console.error('Failed to track mood:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setSelectedMood(null);
    setNote('');
    setMoodModalOpen(false);
  };

  return (
    <Dialog open={moodModalOpen} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Как вы себя чувствуете?</DialogTitle>
          <DialogDescription>
            Отметьте своё настроение и добавьте комментарий (опционально)
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-5 gap-2">
            {MOOD_LEVELS.map((level) => (
              <button
                key={level.value}
                onClick={() => setSelectedMood(level.value)}
                className={`flex flex-col items-center rounded-lg p-2 transition-colors ${
                  selectedMood === level.value
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-accent'
                }`}
              >
                <span className="text-2xl">{level.emoji}</span>
                <span className="text-xs mt-1">{level.value}</span>
              </button>
            ))}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Комментарий (опционально)</label>
            <Textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Почему вы себя так чувствуете?"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={handleClose}>
            Отмена
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={selectedMood === null || isLoading}
          >
            {isLoading ? 'Сохранение...' : 'Сохранить'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
