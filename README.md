# MeetingSummarizer - AI-ассистент для анализа встреч

[![CI Pipeline](https://github.com/mos333s/meeting-summarizer/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/mos333s/meeting-summarizer/actions/workflows/ci.yml)

Веб-приложение для анализа транскриптов встреч с помощью Google Gemini. Преобразует длинные записи разговоров в краткое резюме, ключевые тезисы и список задач с указанием ответственных, сроков и приоритетов.

![Интерфейс приложения](https://i.postimg.cc/T199qhG5/Screenshot-30.png)

---

## Демо и материалы

- **Live Demo (Frontend):** [https://meeting-summarizer-git-main-mos3s.vercel.app/](https://meeting-summarizer-git-main-mos3s.vercel.app/)
- **Backend API (Swagger):** [https://meeting-summarizer-api-czdz.onrender.com/api/docs](https://meeting-summarizer-api-czdz.onrender.com/api/docs)

---

## Основные возможности

- **Анализ транскриптов.** Генерация заголовка встречи, краткого резюме, ключевых тезисов и списка задач.
- **Контроль достоверности данных.** Ответственные и дедлайны указываются только при наличии соответствующей информации в исходном тексте. Если данные не были озвучены, они остаются незаполненными.
- **Обработка ошибок и граничных случаев.**
  - Проверка пользовательского ввода: пустые строки и текст из пробелов не отправляются на сервер.
  - Отдельное уведомление, если в разговоре не обнаружено задач.
  - Сохранение введённого текста и возможность повторить запрос при сетевых ошибках или проблемах API.
- **Поддержка языков (`auto` / `ru` / `en`).** Автоматическое определение языка транскрипта или принудительная генерация результата на выбранном языке.

---

## Стек технологий

**Frontend**
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![TypeScript](https://img.shields.io/badge/typescript-%23007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4.svg?style=for-the-badge&logo=axios&logoColor=white)
![Sass](https://img.shields.io/badge/sass-%23CC6699.svg?style=for-the-badge&logo=sass&logoColor=white)

**Backend & AI**
![NestJS](https://img.shields.io/badge/nestjs-%23E0234E.svg?style=for-the-badge&logo=nestjs&logoColor=white)
![Swagger](https://img.shields.io/badge/Swagger-%2385EA2D.svg?style=for-the-badge&logo=swagger&logoColor=black)
![Google Gemini](https://img.shields.io/badge/google%20gemini-%238E75B2.svg?style=for-the-badge&logo=google%20gemini&logoColor=white)

**Инфраструктура и DevOps**
![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?style=for-the-badge&logo=docker&logoColor=white)
![Nginx](https://img.shields.io/badge/nginx-%23009639.svg?style=for-the-badge&logo=nginx&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/github%20actions-%232671E5.svg?style=for-the-badge&logo=githubactions&logoColor=white)

**Тестирование и качество кода**
![Jest](https://img.shields.io/badge/jest-%23C21325.svg?style=for-the-badge&logo=jest&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-%23252529.svg?style=for-the-badge&logo=vitest&logoColor=FCC72B)
![Playwright](https://img.shields.io/badge/%F0%9F%8E%AD%20Playwright-2EAD33.svg?style=for-the-badge&logo=playwright&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-%234B3263.svg?style=for-the-badge&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/prettier-%23F7B93E.svg?style=for-the-badge&logo=prettier&logoColor=black)

---

## Переменные окружения

Для работы приложения потребуются следующие переменные окружения:

### Сервер (`apps/server/.env`)

| Переменная       | Обязательна | Описание                                          | Пример значения         |
| :--------------- | :---------: | :------------------------------------------------ | :---------------------- |
| `GEMINI_API_KEY` |     Да      | API-ключ для доступа к Google Gemini              | `AIzaSy...`             |
| `GEMINI_MODEL`   |     Нет     | Идентификатор используемой модели Gemini          | `gemini-3.5-flash`      |
| `PORT`           |     Нет     | Порт запуска NestJS-сервера (по умолчанию `3000`) | `3000`                  |
| `CORS_ORIGIN`    |     Нет     | Разрешённый домен фронтенда для CORS              | `http://localhost:5173` |

### Клиент (`apps/client/.env`)

| Переменная     | Обязательна | Описание                                                                          | Пример значения              |
| :------------- | :---------: | :-------------------------------------------------------------------------------- | :--------------------------- |
| `VITE_API_URL` |     Нет     | Базовый URL бэкенда с префиксом `/api` (по умолчанию `http://localhost:3000/api`) | `/api` или `https://.../api` |

---

## Установка и запуск

### Вариант 1: Через Docker Compose (рекомендуемый)

Для запуска приложения в production-конфигурации (Nginx + React + NestJS) достаточно установленного и запущенного Docker с поддержкой Docker Compose.

1. **Клонируйте репозиторий:**

   ```bash
   git clone https://github.com/mos333s/meeting-summarizer
   cd meeting-summarizer
   ```

2. **Создайте файл конфигурации сервера и укажите ваш API-ключ:**

   ```bash
   cp apps/server/.env.example apps/server/.env
   ```

   Откройте `apps/server/.env` и впишите действующий `GEMINI_API_KEY`.

3. **Соберите и запустите контейнеры:**

   ```bash
   docker compose up --build
   ```

4. **Откройте приложение в браузере:**
   [http://localhost](http://localhost)

Для остановки контейнеров нажмите `Ctrl + C` и выполните `docker compose down`.

---

### Вариант 2: Локальный запуск для разработки (без Docker)

Для локальной разработки можно запустить frontend и backend отдельно через `npm` (требуется Node.js v22+).

1. **Клонируйте репозиторий:**

   ```bash
   git clone https://github.com/mos333s/meeting-summarizer
   cd meeting-summarizer


   ```

2. **Установка зависимостей**

   Из корневой директории проекта выполните:

   ```bash
   npm install
   ```

3. **Настройка backend**

   Создайте файл `apps/server/.env` на основе примера и укажите свой `GEMINI_API_KEY`:

   ```bash
   cp apps/server/.env.example apps/server/.env
   ```

4. **Настройка frontend**

   При необходимости создайте `apps/client/.env`:

   ```env
   VITE_API_URL=http://localhost:3000/api
   ```

5. **Запуск приложения**

   Откройте два терминала из корневой директории проекта.

   Первый — backend:

   ```bash
   npm run start:dev --workspace=apps/server
   ```

   Второй — frontend:

   ```bash
   npm run dev --workspace=apps/client
   ```

После запуска frontend будет доступен по адресу `http://localhost:5173`, backend — `http://localhost:3000`.
Swagger-документация API доступна по адресу `http://localhost:3000/api/docs`.

---

## Тестирование

В проекте используются unit-, integration- и E2E-тесты. Вызовы Google Gemini в тестах замоканы, поэтому для их запуска не требуется действующий API-ключ.

```bash
# Юнит- и интеграционные тесты бэкенда (Jest)
npm test --workspace=apps/server

# E2E-тесты API бэкенда (Supertest)
npm run test:e2e --workspace=apps/server

# Юнит- и компонентные тесты фронтенда (Vitest)
npm test --workspace=apps/client

# E2E-тесты фронтенда в браузере (Playwright)
npm run test:e2e --workspace=apps/client
```

---

## Архитектура и принятые технические решения

- **Монорепозиторий на npm workspaces.** Frontend и backend размещены в одном репозитории (apps/client и apps/server). Общий package-lock.json, единая конфигурация инструментов разработки и централизованный CI упрощают управление зависимостями и проверку изменений.
- **Structured Outputs и JSON Schema.** Для ответа LLM используется заранее определённая JSON-схема вместо свободного текстового формата. Это позволяет получать данные предсказуемой структуры, ограничивать допустимые значения полей и упрощает дальнейшую обработку ответа на сервере.
- **Разделение ответственности на backend.** Входящие данные проверяются через DTO, обработка исключений централизована, а взаимодействие с Google Gemini вынесено в отдельный GeminiService. Благодаря этому логика работы с AI-провайдером не привязана непосредственно к контроллерам.
- **Nginx как reverse proxy.** В Docker-конфигурации Nginx выступает единой точкой входа на 80-м порту: раздаёт собранную статическую версию React-приложения и перенаправляет запросы /api/* во внутренний контейнер backend. Это позволяет использовать единый origin для frontend и API.
- **Автоматизированный CI-пайплайн.** GitHub Actions запускает проверки при push и Pull Request в main: линтинг, сборку frontend и backend, тесты и проверку сборки Docker-образов.

---

## Ограничения текущей версии и план развития

### Текущие ограничения

- **Нет постоянного хранения данных.** Результаты анализа не сохраняются между сессиями, поэтому после перезагрузки страницы история встреч недоступна.
- **Зависимость от внешнего API и хостинга.** Скорость обработки и доступность приложения зависят от Google Gemini и выбранного хостинга. На бесплатном тарифе Render первый запрос после периода простоя может занимать 30–50 секунд. Также действуют ограничения API на количество и размер запросов.
- **Только текстовые транскрипты.** Для анализа необходимо самостоятельно подготовить расшифровку встречи. Загрузка аудио- и видеозаписей пока не поддерживается.

### Что можно улучшить при развитии продукта

1. **Авторизация и история встреч.** Добавить регистрацию и авторизацию пользователей, хранение результатов анализа в PostgreSQL с использованием Prisma ORM, а также возможность просматривать историю встреч и редактировать задачи.
2. **Транскрибация аудио и видео.** Реализовать загрузку записей встреч (.mp3, .mp4, .wav), автоматическое распознавание речи и разделение текста по спикерам (speaker diarization).
3. **Экспорт и интеграции.** Добавить экспорт результатов в Markdown и PDF, а также интеграцию с Jira, Linear, Notion и Trello для передачи сформированных задач.
4. **Темы оформления.** Добавить светлую, тёмную и системную темы с возможностью ручного переключения.
5. **Локализация интерфейса.** Расширить языковую поддержку приложения, добавив переводы элементов интерфейса и сообщений системы.
6. **Ограничение частоты запросов (Rate Limiting).** Добавить ограничение количества запросов к API для защиты от чрезмерного использования ресурсов и злоупотреблений.
