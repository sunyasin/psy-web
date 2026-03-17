import { config } from '../config';

interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export const llmService = {
  async chat(messages: LLMMessage[], sessionType: string = 'free'): Promise<string> {
    const systemPrompt = this.getSystemPrompt(sessionType);
    
    const allMessages = [
      { role: 'system' as const, content: systemPrompt },
      ...messages,
    ];

    try {
      // Using AITUNNEL API
      const response = await fetch(`${config.aitunnel.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.aitunnel.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: allMessages,
          temperature: 0.7,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        throw new Error(`LLM API error: ${response.statusText}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || 'Извините, произошла ошибка. Попробуйте ещё раз.';
    } catch (error) {
      console.error('LLM Service Error:', error);
      throw error;
    }
  },

  getSystemPrompt(sessionType: string): string {
    switch (sessionType) {
      case 'PST':
        return `Ты - Проблемно-Структурированный Терапевт (PST). Твоя задача:
- Помогать пользователю структурировать его проблемы
- Использовать 5-этапную модель PST: идентификация проблемы, анализ причин, поиск альтернатив, план действий, оценка
- Задавать конкретные вопросы для выявления деталей
- Помогать пользователю найти практические решения
- Поддерживать эмпатичный, но направляющий тон
- Отвечай на русском языке`;
      
      case 'CBT':
        return `Ты - Когнитивно-Поведенческий Терапевт (CBT). Твоя задача:
- Помогать пользователю идентифицировать негативные мысли
- Использовать технику когнитивной реструктуризации
- Помогать распознавать когнитивные искажения
- Предлагать поведенческие эксперименты
- Работать с автоматическими мыслями
- Поддерживать пользователя в изменении паттернов мышления
- Отвечай на русском языке`;
      
      default:
        return `Ты - дружелюбный терапевтический помощник PsychoWeb. Твоя задача:
- Поддерживать эмпатичный и понимающий тон
- Помогать пользователю с его проблемами
- Предлагать конструктивные решения
- Если пользователь говорит о суицидальных мыслях или кризисе, немедленно предложи обратиться к специалистам
- Не давай медицинские рекомендации
- Отвечай на русском языке`;
    }
  },

  async analyzeMood(text: string): Promise<number> {
    const prompt = `Проанализируй текст и определи настроение автора по шкале от 1 до 10, где 1 - очень плохо, 10 - отлично.
Текст: "${text}"
Ответь только числом.`;

    try {
      const response = await fetch(`${config.aitunnel.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.aitunnel.apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.3,
          max_tokens: 10,
        }),
      });

      const data = await response.json();
      const mood = parseInt(data.choices[0]?.message?.content?.trim() || '5', 10);
      return Math.min(10, Math.max(1, mood));
    } catch {
      return 5;
    }
  },
};
