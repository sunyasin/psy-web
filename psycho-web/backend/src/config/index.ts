import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  supabase: {
    url: process.env.SUPABASE_URL || '',
    anonKey: process.env.SUPABASE_ANON_KEY || '',
    serviceKey: process.env.SUPABASE_SERVICE_KEY || '',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'your-secret-key',
    expiresIn: '7d',
  },
  openai: {
    apiKey: process.env.OPENAI_API_KEY || '',
  },
  aitunnel: {
    apiKey: process.env.AITUNNEL_API_KEY || '',
    baseUrl: process.env.AITUNNEL_BASE_URL || 'https://api.aitunnel.ru/v1',
  },
};
