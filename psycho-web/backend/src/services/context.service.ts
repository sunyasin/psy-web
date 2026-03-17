import { goalsService, sessionsService, messagesService } from './supabase.service';
import type { Goal, Session, Message } from '../types';

interface ContextData {
  userId: string;
  goal?: Goal;
  session?: Session;
  recentMessages: Message[];
}

export const contextService = {
  async buildContext(userId: string, goalId?: number, sessionId?: number): Promise<string> {
    let contextParts: string[] = [];

    // Get goal context if available
    if (goalId) {
      try {
        const goal = await goalsService.getById(goalId, userId);
        contextParts.push(`Текущая цель: ${goal.title}`);
        if (goal.description) {
          contextParts.push(`Описание цели: ${goal.description}`);
        }
        if (goal.obstacles) {
          const obstacles = [
            ...(goal.obstacles.physical || []),
            ...(goal.obstacles.psychological || [])
          ];
          if (obstacles.length > 0) {
            contextParts.push(`Препятствия: ${obstacles.join(', ')}`);
          }
        }
      } catch {
        // Goal not found, continue without it
      }
    }

    // Get session context if available
    if (sessionId) {
      try {
        const session = await sessionsService.getById(sessionId, userId);
        contextParts.push(`Тип сессии: ${session.session_type}`);
        if (session.mood_start) {
          contextParts.push(`Настроение в начале сессии: ${session.mood_start}/10`);
        }
      } catch {
        // Session not found, continue without it
      }
    }

    // Get recent conversation context
    if (sessionId) {
      try {
        const messages = await messagesService.getBySession(sessionId, userId);
        if (messages.length > 0) {
          const recentMessages = messages.slice(-6); // Last 3 exchanges
          const conversation = recentMessages
            .map(m => `${m.role === 'user' ? 'Пользователь' : 'Ассистент'}: ${m.content.substring(0, 200)}`)
            .join('\n');
          contextParts.push(`Недавний разговор:\n${conversation}`);
        }
      } catch {
        // Messages not found, continue without them
      }
    }

    return contextParts.join('\n\n');
  },

  generateWelcomeMessage(sessionType?: string): string {
    const baseMessage = `Привет! Я PsychoWeb - ваш терапевтический помощник.

Я здесь, чтобы выслушать вас и помочь разобраться с вашими мыслями и чувствами.

${sessionType === 'PST' 
  ? 'Мы будем работать в рамках Проблемно-Структурированной терапии (PST). Это поможет вам структурировать проблему и найти практические решения.'
  : sessionType === 'CBT'
  ? 'Мы будем работать в рамках Когнитивно-Поведенческой терапии (CBT). Это поможет вам понять связь между мыслями и поведением.'
  : 'Вы можете просто рассказать, что вас беспокоит, или выбрать тип сессии из меню.'
}

Пожалуйста, помните: я - ИИ, и мои рекомендации не заменяют профессиональную медицинскую помощь. Если вы находитесь в кризисе, пожалуйста, обратитесь к специалистам.

Чем могу помочь?`;

    return baseMessage;
  },
};
