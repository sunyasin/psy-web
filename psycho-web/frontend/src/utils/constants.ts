export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
export const WS_URL = import.meta.env.VITE_WS_URL || '';

export const SESSION_TYPES = {
  PST: 'PST',
  CBT: 'CBT',
  FREE: 'free',
  CRISIS: 'crisis',
} as const;

export const MOOD_LEVELS = [
  { value: 1, label: 'Очень плохо', emoji: '😢' },
  { value: 2, label: 'Плохо', emoji: '😞' },
  { value: 3, label: 'Не очень', emoji: '😔' },
  { value: 4, label: 'Ниже среднего', emoji: '😐' },
  { value: 5, label: 'Нейтрально', emoji: '😌' },
  { value: 6, label: 'Немного лучше', emoji: '🙂' },
  { value: 7, label: 'Хорошо', emoji: '😊' },
  { value: 8, label: 'Очень хорошо', emoji: '😄' },
  { value: 9, label: 'Отлично', emoji: '😁' },
  { value: 10, label: 'Превосходно', emoji: '🤩' },
];

export const COMMAND_BUTTONS = [
  { id: 'pst', label: 'PST', description: 'Проблемно-структурированная терапия' },
  { id: 'cbt', label: 'CBT', description: 'Когнитивно-поведенческая терапия' },
  { id: 'test', label: 'Тест', description: 'Пройти психологический тест' },
  { id: 'mood', label: 'Настроение', description: 'Записать настроение' },
  { id: 'end', label: 'Завершить', description: 'Завершить сессию' },
];

export const DISCLAIMER_TEXT = `
**Важное примечание**

Этот чат-бот использует искусственный интеллект и не является заменой профессиональной медицинской или психологической помощи. 

Информация, предоставляемая ботом, носит образовательный и информационный характер и не должна использоваться для постановки диагноза или лечения.

Если вы находитесь в кризисной ситуации или нуждаетесь в немедленной помощи, пожалуйста, обратитесь к специалистам:

- **Телефон доверия**: 8-800-2000-122 (бесплатно по России)
- **Центр экстренной психологической помощи МЧС**: 8-499-216-50-50

Используя этот сервис, вы соглашаетесь с тем, что понимаете ограничения ИИ и не будете полагаться на него в критических ситуациях.
`;

export const PHQ9_SEVERITY = [
  { min: 0, max: 4, label: 'Минимальная депрессия', color: '#22c55e' },
  { min: 5, max: 9, label: 'Лёгкая депрессия', color: '#84cc16' },
  { min: 10, max: 14, label: 'Умеренная депрессия', color: '#eab308' },
  { min: 15, max: 19, label: 'Умеренно-тяжёлая депрессия', color: '#f97316' },
  { min: 20, max: 27, label: 'Тяжёлая депрессия', color: '#ef4444' },
];

export const GAD7_SEVERITY = [
  { min: 0, max: 4, label: 'Минимальная тревога', color: '#22c55e' },
  { min: 5, max: 9, label: 'Лёгкая тревога', color: '#84cc16' },
  { min: 10, max: 14, label: 'Умеренная тревога', color: '#eab308' },
  { min: 15, max: 21, label: 'Тяжёлая тревога', color: '#ef4444' },
];
