export interface Test {
  id: number;
  userId: string;
  goalId?: number;
  testType: 'PHQ9' | 'GAD7' | 'custom';
  score?: number;
  answers: Record<string, number>;
  results?: Record<string, unknown>;
  context: 'initial' | 'progress_check' | 'final';
  completedAt: string;
}

export interface PHQ9Question {
  id: number;
  text: string;
  options: { value: number; label: string }[];
}

export interface GAD7Question {
  id: number;
  text: string;
  options: { value: number; label: string }[];
}

export interface TestResult {
  score: number;
  severity: string;
  recommendations: string[];
}

export const PHQ9_QUESTIONS: PHQ9Question[] = [
  {
    id: 1,
    text: "Малоинтересность или удовольствие от занятий",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 2,
    text: "Подавленность, депрессия, безнадёжность",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 3,
    text: "Трудности с засыпанием, сном или чрезмерная сонливость",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 4,
    text: "Усталость или недостаток энергии",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 5,
    text: "Плохой аппетит или переедание",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 6,
    text: "Плохо о себе, чувство неудачи, вина",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 7,
    text: "Трудности концентрации",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 8,
    text: "Замедленность движений или речи, или наоборот - беспокойство",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 9,
    text: "Мысли о том, что лучше было бы умереть",
    options: [
      { value: 0, label: "Совсем нет" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
];

export const GAD7_QUESTIONS: GAD7Question[] = [
  {
    id: 1,
    text: "Чувство нервозности, тревоги или напряжённости",
    options: [
      { value: 0, label: "Совсем не беспокоило" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 2,
    text: "Неспособность контролировать беспокойство",
    options: [
      { value: 0, label: "Совсем не беспокоило" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 3,
    text: "Чрезмерное беспокойство по разным поводам",
    options: [
      { value: 0, label: "Совсем не беспокоило" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 4,
    text: "Трудности расслабиться",
    options: [
      { value: 0, label: "Совсем не беспокоило" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 5,
    text: "Беспокойство настолько сильное, что трудно сидеть на месте",
    options: [
      { value: 0, label: "Совсем не беспокоило" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 6,
    text: "Раздражительность",
    options: [
      { value: 0, label: "Совсем не беспокоило" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
  {
    id: 7,
    text: "Чувство страха, как будто может произойти что-то ужасное",
    options: [
      { value: 0, label: "Совсем не беспокоило" },
      { value: 1, label: " несколько дней" },
      { value: 2, label: "более половины дней" },
      { value: 3, label: "почти каждый день" },
    ],
  },
];
