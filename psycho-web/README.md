# PsychoWeb

Веб-приложение для психотерапевтической помощи на основе искусственного интеллекта. Ремикс Telegram-бота PsychoBot в полноценное веб-приложение.

## Функции

- **Многоцелевая система** - работа с несколькими целями одновременно
- **Терапевтические сессии** - PST и CBT подходы
- **Авто-определение режима** - бот сам выбирает PST или CBT
- **Психологические тесты** - PHQ-9, GAD-7
- **Трекинг настроения** - ежедневный трекинг с графиками
- **Кризисная модерация** - детекция опасных мыслей
- **Этические ограничения** - дисклеймеры о ИИ

## Технологический стек

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Zustand (state management)
- React Query
- Socket.io-client
- Recharts
- React Markdown

### Backend
- Node.js
- Express
- TypeScript
- Socket.io
- Supabase (PostgreSQL + Auth)
- JWT Authentication

### Database
- Supabase (PostgreSQL)
- Row Level Security (RLS)

### External APIs
- AITUNNEL (GPT-4o-mini)

## Структура проекта

```
psycho-web/
├── frontend/          # React + Vite + TypeScript
├── backend/           # Node.js + Express + TypeScript
├── database/          # Supabase schema
├── shared/            # Shared types
├── docker-compose.yml
└── README.md
```

## Установка

### Требования
- Node.js 18+
- Docker (опционально)
- Supabase аккаунт

### Локальная разработка

1. Клонируйте репозиторий
2. Установите зависимости:

```bash
# Frontend
cd frontend
npm install

# Backend
cd backend
npm install
```

3. Настройте переменные окружения:

Создайте `.env` файл в директории backend:

```env
PORT=3001
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_KEY=your_service_key
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_key
AITUNNEL_API_KEY=your_aitunnel_key
```

4. Настройте Supabase:

Выполните SQL из `database/schema.sql` в Supabase SQL Editor

5. Запустите приложение:

```bash
# Backend
cd backend
npm run dev

# Frontend (в другом терминале)
cd frontend
npm run dev
```

### Docker

```bash
docker-compose up --build
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Регистрация
- `POST /api/auth/login` - Вход
- `POST /api/auth/logout` - Выход
- `GET /api/auth/me` - Текущий пользователь

### Goals
- `GET /api/goals` - Список целей
- `POST /api/goals` - Создать цель
- `GET /api/goals/:id` - Получить цель
- `PUT /api/goals/:id` - Обновить цель
- `DELETE /api/goals/:id` - Удалить цель

### Sessions
- `GET /api/sessions/active` - Активная сессия
- `POST /api/sessions` - Создать сессию
- `PUT /api/sessions/:id/end` - Завершить сессию
- `GET /api/sessions/:id/messages` - Сообщения сессии

### Messages
- `POST /api/messages` - Отправить сообщение

### Tests
- `GET /api/tests` - Результаты тестов
- `POST /api/tests` - Сохранить результат

### Mood
- `GET /api/mood` - История настроения
- `POST /api/mood` - Записать настроение

### Analytics
- `GET /api/analytics` - Полная аналитика
- `GET /api/analytics/progress/:goalId` - Прогресс цели
- `GET /api/analytics/mood-trend` - Тренд настроения

## Лицензия

MIT
