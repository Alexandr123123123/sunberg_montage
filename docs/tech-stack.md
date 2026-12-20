# Технологический стек и правила проекта

Сайт электромонтажной компании (Бельгия).
**Принципы:** простота, мейнстримные инструменты, готовность к росту (интернет-магазин на этапе 2), минимум зависимостей.

## 1. Технологии

- **Язык:** JavaScript (ES2023+), JSDoc и `checkJs` для подсказок в редакторе. Без TypeScript.
- **Фреймворк:** Next.js (App Router), React.
- **Стили:** обычный CSS и CSS Modules. Без Tailwind, Sass, CSS-in-JS.
- **Мультиязычность:** `next-intl` (`nl`, `fr`), переводы в `messages/*.json`.
- **Формы:** `react-hook-form` и `zod`, отправка через Server Actions.
- **Данные:** на этапе 1 контент в коде и файлах переводов. CMS и БД подключаются позже, только через `lib/`.
- **Магазин (этап 2):** сейчас не реализуется, место зарезервировано. Платежи через Mollie.

## 2. Именование

### Код
- **Компоненты:** `PascalCase` (`ServiceCard.jsx`).
- **Хуки:** `camelCase` с префиксом `use` (`useCart.js`).
- **Функции и утилиты:** `camelCase` (`formatPrice.js`).
- **Константы:** `UPPER_SNAKE_CASE` (`MAX_UPLOAD_SIZE`).
- **Папки и route-сегменты:** `kebab-case` (`service-areas/`).
- **Ветки Git:** `feat/...`, `fix/...`
- **Коммиты:** Conventional Commits (`feat(shop): add cart drawer`).

### CSS-классы
- Только латиница, регистр `kebab-case` в глобальных файлах.
- В CSS Modules простые имена: `.card`, `.title`, `.isActive`. Изоляцию даёт сам модуль.
- В глобальных файлах BEM: `.block`, `.block__element`, `.block--modifier` (пример: `.btn`, `.btn__icon`, `.btn--primary`).
- Вложенность элементов не глубже одного уровня (`.block__el__el` запрещено).
- Состояния: `is-open`, `is-active`, `has-error`.
- Префикс `js-` только для привязки скриптов, стилей на нём нет.
- Значения (цвета, отступы, шрифты, радиусы) берутся только из CSS-переменных в `src/styles/tokens.css`. Никаких магических чисел в компонентах.
- Адаптивность: mobile-first, `min-width`. Брейкпоинты записаны комментарием в `tokens.css`.

## 3. Организация директорий

Принцип: **feature-based**. Код группируется по предметной области, а не по типу файла.

```text
src/
├── app/                  # маршруты Next.js
│   ├── [locale]/
│   │   ├── (marketing)/  # главная, services, projects, contact, privacy, cookies
│   │   ├── (shop)/       # этап 2: products, cart, checkout
│   │   ├── layout.js
│   │   └── not-found.js
│   ├── api/              # webhooks, служебные маршруты
│   ├── sitemap.js
│   └── robots.js
├── features/             # бизнес-модули
│   ├── quote-request/    # components/, actions.js, schema.js, index.js
│   ├── services/
│   ├── projects/
│   └── shop/             # этап 2: cart/, catalog/, checkout/
├── components/
│   ├── ui/               # Button, Input, Select, Container
│   ├── layout/           # Header, Footer, Navigation, LanguageSwitcher
│   └── sections/         # Hero, ServicesGrid, CTA, FAQ
├── lib/                  # внешние сервисы: email/, seo/, mollie/, cms/
├── hooks/
├── utils/
├── config/               # site.js, navigation.js
├── i18n/                 # routing.js, request.js
└── styles/               # tokens.css, reset.css, base.css, utilities.css, globals.css
messages/                 # nl.json, fr.json
public/                   # статика, шрифты, иконки
docs/                     # описание архитектуры
```

### Структура компонента
Своя папка, рядом файл стилей:
```text
Button/
├── Button.jsx
└── Button.module.css
```

## 4. Правила зависимостей

- `app` импортирует из `features`, `components`, `lib`.
- `features` не импортируют друг друга напрямую, только через публичный `index.js`.
- `components/ui` не содержит бизнес-логики.
- Внешние сервисы подключаются только через `lib/`.
