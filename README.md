# 🏃 Marathon Skills v7 — Next.js + Google Auth + Supabase

## Что нового по сравнению с v6
- Вход через Google OAuth (кнопка «Войти» в шапке)
- Вход admin/admin для панели администратора
- Имя и фото пользователя в шапке после входа
- Все участники сохраняются в Supabase PostgreSQL
- Защищённые маршруты — без входа редирект на /login
- 4 темы сохраняются в localStorage

## Структура
```
pages/
  login.js              — страница входа (Google + admin/admin)
  index.js              — главная
  register.js           — регистрация → сохраняет в БД
  bmi.js                — калькулятор BMI
  participants.js       — таблица из БД
  admin.js              — панель администратора
  api/
    auth/[...nextauth]  — Google OAuth
    participants/       — REST API (GET/POST/PUT/DELETE)
```

## Шаги деплоя

### 1. Supabase
- supabase.com → New Project
- SQL Editor → выполнить supabase_schema.sql
- Project Settings → API → скопировать URL и service_role key

### 2. Google Console
- console.cloud.google.com → New Project
- APIs & Services → OAuth consent screen → External
- Credentials → OAuth 2.0 Client ID → Web application
- Redirect URI: https://ваш-проект.vercel.app/api/auth/callback/google

### 3. GitHub
- Новый репозиторий (Public)
- Загрузить все файлы

### 4. Vercel
- New Project → импорт репо
- Environment Variables (6 штук из .env.example)
- Deploy
