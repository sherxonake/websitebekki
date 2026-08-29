# ZETA.UZ storefront

Первая рабочая версия сайта ZETA.UZ: главная страница и основа каталога фитнес-оборудования для всего Узбекистана.

## Стек

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- GitHub для истории и совместной разработки
- Vercel для preview-сборок и production

## Локальный запуск

```bash
npm install
npm run dev
```

Сайт будет доступен на [http://localhost:3000](http://localhost:3000).

## Проверки

```bash
npm run lint
npm run typecheck
npm run build
```

## Подключение Vercel

1. Импортировать GitHub-репозиторий `sherxonake/websitebekki` в Vercel.
2. Оставить автоматически определённый preset `Next.js`.
3. После подключения домена добавить переменную `NEXT_PUBLIC_SITE_URL` со значением production-адреса.
4. Каждый pull request получит отдельный preview URL, а изменения в основной ветке будут публиковаться в production.

Дополнительный `vercel.json` не нужен: проект использует стандартную конфигурацию Next.js.
