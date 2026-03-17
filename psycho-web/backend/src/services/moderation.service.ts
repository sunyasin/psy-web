import { config } from '../config';

interface ModerationResult {
  isCrisis: boolean;
  keywords: string[];
  recommendation: string;
}

const CRISIS_KEYWORDS = [
  'суицид',
  'самоубийство',
  'умереть',
  'покончить с собой',
  'не хочу жить',
  'лучше бы я умер',
  ' причинить себе',
  'убить себя',
  'нанести себе',
];

export const moderationService = {
  async checkContent(text: string): Promise<ModerationResult> {
    const lowerText = text.toLowerCase();
    const foundKeywords = CRISIS_KEYWORDS.filter(keyword => 
      lowerText.includes(keyword.toLowerCase())
    );

    if (foundKeywords.length > 0) {
      return {
        isCrisis: true,
        keywords: foundKeywords,
        recommendation: this.getCrisisRecommendation(),
      };
    }

    return {
      isCrisis: false,
      keywords: [],
      recommendation: '',
    };
  },

  getCrisisRecommendation(): string {
    return `Я очень обеспокоен тем, что вы написали. Пожалуйста, знайте, что вы не одиноки, и есть люди, которые могут помочь.

Если вы думаете о том, чтобы причинить себе вред, пожалуйста, свяжитесь с профессионалами:

📞 **Телефон доверия (Россия)**: 8-800-2000-122 (бесплатно)
📞 **Центр экстренной психологической помощи МЧС**: 8-499-216-50-50
📞 **Единый номер экстренных служб**: 112

Если вы находитесь в опасности прямо сейчас, пожалуйста, позвоните 112 или обратитесь в ближайшее отделение скорой помощи.

Вы также можете поговорить со мной - я здесь, чтобы выслушать вас. Расскажите, что вас беспокоит?`;
  },

  async analyzeSentiment(text: string): Promise<'positive' | 'neutral' | 'negative'> {
    // Simple keyword-based sentiment analysis
    const positiveWords = ['хорошо', 'радост', 'счастлив', 'прекрасно', 'отлично', 'люблю', 'благодар'];
    const negativeWords = ['плохо', 'грустно', 'ужасно', 'ненавижу', 'страх', 'тревог', 'депресс', 'устал'];

    const lowerText = text.toLowerCase();
    let positiveCount = 0;
    let negativeCount = 0;

    positiveWords.forEach(word => {
      if (lowerText.includes(word)) positiveCount++;
    });

    negativeWords.forEach(word => {
      if (lowerText.includes(word)) negativeCount++;
    });

    if (negativeCount > positiveCount) return 'negative';
    if (positiveCount > negativeCount) return 'positive';
    return 'neutral';
  },
};
