import { useState } from 'react';
import { useUIStore } from '@/store/uiStore';
import { analyticsService } from '@/services/analytics.service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PHQ9_QUESTIONS, GAD7_QUESTIONS } from '@/types';
import { PHQ9_SEVERITY, GAD7_SEVERITY } from '@/utils/constants';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

type TestType = 'PHQ9' | 'GAD7';

export function TestModal() {
  const { testModalOpen, setTestModalOpen } = useUIStore();
  const [testType, setTestType] = useState<TestType | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ score: number; severity: string } | null>(null);

  const questions = testType === 'PHQ9' ? PHQ9_QUESTIONS : GAD7_QUESTIONS;
  const severity = testType === 'PHQ9' ? PHQ9_SEVERITY : GAD7_SEVERITY;

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const calculateScore = () => {
    return Object.values(answers).reduce((sum, val) => sum + val, 0);
  };

  const getSeverity = (score: number) => {
    return severity.find((s) => score >= s.min && score <= s.max) || severity[0];
  };

  const handleSubmit = async () => {
    const score = calculateScore();
    const sev = getSeverity(score);
    setResult({ score, severity: sev.label });
    setIsLoading(true);

    try {
      await analyticsService.saveTestResult({
        testType,
        score,
        answers,
        context: 'initial',
      });
    } catch (error) {
      console.error('Failed to save test result:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setTestType(null);
    setAnswers({});
    setResult(null);
    setTestModalOpen(false);
  };

  return (
    <Dialog open={testModalOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Психологические тесты</DialogTitle>
          <DialogDescription>
            Пройдите тест для оценки вашего состояния
          </DialogDescription>
        </DialogHeader>

        {!testType && !result && (
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="cursor-pointer hover:bg-accent" onClick={() => setTestType('PHQ9')}>
              <CardHeader>
                <CardTitle>Тест PHQ-9</CardTitle>
                <CardDescription>
                  Оценка депрессии
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Тест на выявление симптомов депрессии
                </p>
              </CardContent>
            </Card>
            <Card className="cursor-pointer hover:bg-accent" onClick={() => setTestType('GAD7')}>
              <CardHeader>
                <CardTitle>Тест GAD-7</CardTitle>
                <CardDescription>
                  Оценка тревоги
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Тест на выявление симптомов тревожного расстройства
                </p>
              </CardContent>
            </Card>
          </div>
        )}

        {testType && !result && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              {testType === 'PHQ9' ? 'Тест PHQ-9' : 'Тест GAD-7'}
            </h3>
            {questions.map((q) => (
              <div key={q.id} className="space-y-2">
                <p className="font-medium">{q.id}. {q.text}</p>
                <div className="flex gap-2">
                  {q.options.map((opt) => (
                    <Button
                      key={opt.value}
                      variant={answers[q.id] === opt.value ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleAnswer(q.id, opt.value)}
                    >
                      {opt.value} - {opt.label}
                    </Button>
                  ))}
                </div>
              </div>
            ))}
            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setTestType(null)}>
                Назад
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={Object.keys(answers).length !== questions.length || isLoading}
              >
                {isLoading ? 'Сохранение...' : 'Завершить тест'}
              </Button>
            </div>
          </div>
        )}

        {result && (
          <div className="space-y-4 text-center">
            <h3 className="text-2xl font-bold">Результат</h3>
            <p className="text-4xl font-bold text-primary">{result.score}</p>
            <p className="text-lg text-muted-foreground">{result.severity}</p>
            <Button onClick={handleClose}>Закрыть</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
