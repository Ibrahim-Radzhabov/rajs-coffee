# Промпт: Премиальный парфюмерный лендинг

> Для Claude Code 4.6. Скопируй целиком и вставь как задачу.

---

## Задача

Создай с нуля одностраничный лендинг премиального парфюмерного бренда **"Maison Noire"** — React + TypeScript + Vite. Визуально роскошный, кинематографичный, с видео-фонами и анимациями. Тёмная палитра с золотыми акцентами. Никаких UI-библиотек. Только чистый CSS.

---

## Стек

- **React 18** + **TypeScript**
- **Vite** (сборщик)
- **Vanilla CSS** (один файл `global.css`, CSS-переменные)
- **Google Fonts:** Playfair Display (serif, italic) + Inter (sans-serif)
- Без Tailwind, без Bootstrap, без styled-components

---

## Структура проекта

```
src/
  components/
    Navbar.tsx
    HeroCarousel.tsx
    RitualSection.tsx
    Testimonials.tsx
    CollectionSection.tsx
    ProcessSection.tsx
    Footer.tsx
  data/
    content.ts          # ВСЕ текстовые данные и URL видео
  hooks/
    useReveal.ts        # IntersectionObserver для scroll-анимаций
  styles/
    global.css          # Единый файл стилей
  App.tsx
  main.tsx
```

---

## Дизайн-система

### Цвета (CSS-переменные в `:root`)

```css
--color-gold: #D4AF37;            /* Акцент — метки, звёзды, CTA */
--color-gold-muted: #B8962E;      /* Приглушённое золото для hover */
--color-deep-black: #0A0A0A;      /* Основной фон, footer */
--color-section-dark: #0F0F0F;    /* Фон ritual-секции */
--color-bg-light: #F5F0EB;        /* Тёплый кремовый — testimonials, collection */
--color-text-dark: #1A1A1A;       /* Текст на светлом фоне */
--color-text-secondary: #555;     /* Вторичный текст */
--color-text-muted: #777;         /* Приглушённый текст */
--color-border: #E0D5C9;          /* Границы карточек (тёплый оттенок) */
```

- Фон body: `#0A0A0A`
- Основной текст: `#FFF` (на тёмных секциях)
- Оверлей на видео: `rgba(0, 0, 0, 0.5)` — чуть темнее, чтобы золотой текст читался

### Типографика

| Элемент | Шрифт | Размер | Стиль |
|---------|-------|--------|-------|
| Заголовки секций | Playfair Display | clamp(36px, 5vw, 56px) | italic, 700 |
| Hero headline | Playfair Display | clamp(56px, 8vw, 96px) | italic, 700 |
| Process headline | Playfair Display | clamp(48px, 6vw, 80px) | italic |
| Логотип | Playfair Display | 28px | italic, 700, letter-spacing 0.05em |
| Метки (labels) | Inter | 11-13px | uppercase, letter-spacing 0.2-0.3em, 600 |
| Основной текст | Inter | 15-16px | line-height 1.6-1.7 |
| Навигация | Inter | 13px | uppercase, letter-spacing 0.15em, 500 |

### Эффекты

- **Glassmorphism на CTA кнопках:** `background: rgba(212, 175, 55, 0.15)`, `backdrop-filter: blur(10px)`, `border: 1px solid rgba(212, 175, 55, 0.3)`
- **Hover на CTA:** `background: rgba(212, 175, 55, 0.25)`
- **Hover на карточках:** `transform: translateY(-5px)`, `box-shadow: 0 12px 40px rgba(0, 0, 0, 0.08)`
- **Scroll reveal:** элементы появляются снизу с `opacity: 0 → 1`, `translateY(30px → 0)`, длительность 0.8s ease
- **Видео-оверлей:** `rgba(0, 0, 0, 0.5)` поверх видео для читаемости текста

---

## Секции (сверху вниз)

### 1. Navbar

- `position: absolute`, `top: 0`, `width: 100%`, `z-index: 100`
- Padding: `40px 60px`
- `pointer-events: none` на контейнере, `auto` на дочерних
- **Слева:** логотип "MAISON NOIRE" — Playfair Display, italic, 28px, белый, letter-spacing 0.05em
- **Центр:** 4 ссылки — АРОМАТЫ, КОЛЛЕКЦИЯ, ИСТОРИЯ, БУТИКИ (uppercase, 13px, белый с opacity 0.6, hover → 1)
- Активная ссылка: белый + подчёркивание (::after pseudo-element, 1px, bottom -8px, gold цвет)
- **Справа:** иконка корзины (SVG, 22x22)

### 2. Hero Carousel

- `height: 100vh`, `overflow: hidden`, `position: relative`
- **3 слайда**, переключаются автоматически каждые 8 секунд
- Каждый слайд:
  - Видео-фон на весь экран (`object-fit: cover`, autoplay, loop, muted)
  - Полупрозрачный overlay `rgba(0, 0, 0, 0.3)`
  - Активный слайд: `opacity: 1`, остальные: `opacity: 0` (transition 1s ease)
  - Контент разделён на **top-left** и **bottom-right**
  - **Top-left:** метка (gold), заголовок (огромный, italic, белый), слоган (italic, чуть мельче, rgba белый 0.8)
  - **Bottom-right:** описание, цена (крупная, rgba белый 0.25), объём, CTA-кнопка (gold glassmorphism)
- **Навигация:**
  - Стрелки влево/вправо: круглые кнопки 52x52px по краям, `border: 1px solid rgba(255,255,255,0.15)`, `backdrop-filter: blur(8px)`
  - Точки-пагинация внизу (10px круги, активная → 28px ширина, gold цвет)
  - Индикатор скролла: текст "Листайте вниз" + стрелка с bounce-анимацией

**Данные слайдов:**

```typescript
const slides = [
  {
    label: 'ЭКСКЛЮЗИВ',
    headline: 'Oud Noir',
    tagline: 'Глубокий, бархатный, магнетичный.',
    description: 'Драгоценный уд из сердца Лаоса, обрамлённый чёрной розой и дымкой ладана. Аромат, который остаётся в памяти.',
    price: '₽12 900',
    unit: '50 мл · Eau de Parfum',
    cta: 'Открыть Oud Noir',
    video: '<URL видео с флаконом тёмного парфюма, slow motion, дым>',
  },
  {
    label: 'HAUTE PARFUMERIE',
    headline: 'Rose Velvet',
    tagline: 'Нежный, чувственный, обволакивающий.',
    description: 'Турецкая роза, пион и кашемировый мускус сплетаются в аромат утончённой женственности и тихой силы.',
    price: '₽8 900',
    unit: '50 мл · Eau de Parfum',
    cta: 'Открыть Rose Velvet',
    video: '<URL видео с розовым/красным парфюмом, лепестки роз>',
  },
  {
    label: 'НОВИНКА СЕЗОНА',
    headline: 'Amber Santal',
    tagline: 'Тёплый, древесный, завораживающий.',
    description: 'Индийский сандал, амбра и ваниль Мадагаскара — роскошный вечерний аромат для тех, кто ценит глубину.',
    price: '₽9 900',
    unit: '50 мл · Eau de Parfum',
    cta: 'Открыть Amber Santal',
    video: '<URL видео с янтарным флаконом, тёплый свет>',
  },
]
```

### 3. Ritual Section

- `min-height: 100vh`, `background: var(--color-section-dark)`
- **Flex row:** левая и правая половины (50/50)
- **Левая (text):**
  - Padding: `120px 60px`
  - Вертикально по центру
  - Метка: "РИТУАЛ" (gold, 11px, uppercase, letter-spacing 0.3em)
  - Заголовок: "Искусство нанесения" (clamp 40-64px, italic, белый)
  - Текст: "Парфюм — это не аксессуар, это продолжение вашей личности. Каждое нанесение — ритуал, каждый вдох — новая глава истории, написанной на вашей коже." (16px, rgba белый 0.7, max-width 420px)
  - CTA: "Узнать больше" + стрелка (gold, uppercase, hover → gap увеличивается)
  - **Все текстовые элементы** имеют класс `.reveal` для scroll-анимации
- **Правая (video):** видео на всю высоту (нанесение парфюма на запястье / распыление, close-up), `object-fit: cover`
- Используй `IntersectionObserver` (threshold 0.15) для запуска анимаций

### 4. Testimonials

- `background: var(--color-bg-light)`, `padding: 120px 0`, `color: var(--color-text-dark)`
- Заголовок: "Впечатления наших клиентов" (italic, serif, centered, тёмный текст)
- **Горизонтальный скролл:** `overflow-x: auto`, `scroll-snap-type: x mandatory`, скрытый scrollbar
- **Карточки (min-width 320px, max-width 400px):**
  - Белый фон, `border: 1px solid var(--color-border)`, `border-radius: 4px`
  - Padding: 32px, flex-column, gap 16px
  - **Header:** имя (bold, 14px) + "ПРОВЕРЕННЫЙ ПОКУПАТЕЛЬ" badge (10px, uppercase, с галочкой SVG)
  - **Stars:** ★★★★★ в gold цвете
  - **Цитата:** 15px, line-height 1.6, color var(--color-text-secondary)
  - **Дата:** 12px, var(--color-text-muted), right-align
  - **Hover:** translateY(-5px), shadow

**Данные отзывов:**

```typescript
const testimonials = [
  {
    name: 'Виктория Лебедева',
    verified: true,
    rating: 5,
    text: '«Oud Noir — это нечто невероятное. Шлейф держится весь день, комплименты не прекращаются. Нашла свой идеальный аромат.»',
    date: '3 дня назад',
  },
  {
    name: 'Андрей Морозов',
    verified: true,
    rating: 5,
    text: '«Amber Santal — тёплый, обволакивающий. Надеваю на важные встречи. Каждый раз чувствую себя увереннее.»',
    date: '1 неделю назад',
  },
  {
    name: 'Елена Соколова',
    verified: true,
    rating: 5,
    text: '«Rose Velvet стал моим повседневным ароматом. Лёгкий, но стойкий. Муж в восторге, подруги спрашивают, что за парфюм.»',
    date: '1 неделю назад',
  },
  {
    name: 'Максим Волков',
    verified: true,
    rating: 5,
    text: '«Качество на уровне нишевых домов за вдвое меньшую цену. Упаковка безупречна, доставка быстрая. Буду заказывать ещё.»',
    date: '2 недели назад',
  },
]
```

### 5. Collection Section

- `background: var(--color-bg-light)`, `padding: 120px 60px`, `text-align: center`
- Метка: "КОЛЛЕКЦИЯ" (gold, uppercase, letter-spacing 0.25em)
- Заголовок: "Откройте наши ароматы" (italic, serif, тёмный текст)
- Подтекст: "От глубоких удовых композиций до нежных цветочных вуалей — найдите аромат, который станет вашей визитной карточкой." (16px, var(--color-text-secondary), max-width 520px)

### 6. Process Sections (×3)

- Каждая секция: `height: 100vh`, fullscreen
- **Структура каждой:**
  - Видео-фон (autoplay, loop, muted, `object-fit: cover`)
  - Overlay: `rgba(0, 0, 0, 0.5)`, z-index 1
  - Content: z-index 2, `text-align: center`, `max-width: 800px`
  - Метка → Заголовок → Описание
- **3 секции:**

```typescript
const processSections = [
  {
    label: 'ПРОИСХОЖДЕНИЕ',
    headline: 'Сбор ингредиентов',
    text: 'От лавандовых полей Прованса до плантаций иланг-иланга на Коморских островах. Мы отбираем лучшее сырьё у проверенных поставщиков, чтобы каждая нота звучала безупречно.',
    video: '<URL видео: цветы, поля, сбор ингредиентов — природа>',
  },
  {
    label: 'МАСТЕРСТВО',
    headline: 'Дистилляция',
    text: 'Медные аламбики, точный контроль температуры, часы терпеливого ожидания. Из тонн лепестков — считанные литры драгоценного абсолю, хранящего душу цветка.',
    video: '<URL видео: лаборатория, колбы, процесс дистилляции>',
  },
  {
    label: 'ИСКУССТВО',
    headline: 'Купаж',
    text: 'Парфюмер-композитор соединяет верхние, сердечные и базовые ноты в единую гармонию. Каждая формула — результат сотен проб, где интуиция встречается с точной наукой.',
    video: '<URL видео: парфюмер за работой, пробирки, блоттеры>',
  },
]
```

### 7. Footer

- `background: var(--color-deep-black)`, `padding: 80px 60px 40px`
- **Grid 4 колонки** (2 на мобильном):
  1. **Бутики:** Москва, Санкт-Петербург, Дубай, Онлайн
  2. **Информация:** О бренде, Персональный подбор, Доставка и возврат
  3. **Мы в соцсетях:** Instagram, Telegram, WhatsApp
  4. **Оплата:** VISA, MC, AMEX, MIR
- Заголовки колонок: 11px, uppercase, var(--color-text-muted), letter-spacing 0.2em
- Ссылки: 15px, rgba(255,255,255,0.7), hover → белый
- **Brand title:** "MAISON NOIRE" — `clamp(80px, 15vw, 200px)`, Playfair Display, bold, white, centered, letter-spacing 0.02em
- **Chat button:** "Написать нам" + иконка, rounded 24px, `background: rgba(212, 175, 55, 0.1)`, hover → 0.2

---

## Анимации и взаимодействия

### Scroll Reveal (хук `useReveal`)
```
Начальное состояние:  opacity: 0; transform: translateY(30px);
Видимое состояние:    opacity: 1; transform: translateY(0);
Transition:           0.8s ease
Trigger:              IntersectionObserver, threshold 0.15
```

### Карусель
- Auto-advance каждые 8 секунд
- Смена слайда: `opacity` transition 1s ease (чуть медленнее, чем у кофе — для элегантности)
- Неактивные слайды: `pointer-events: none`

### Hover-эффекты
- Навигация: color + opacity transition 0.3s
- CTA кнопки: фон ярче, стрелка сдвигается вправо на 4px (transition 0.3s)
- Testimonial cards: translateY(-5px) с тенью (transition 0.3s)
- Ritual CTA: gap 8px → 14px (transition 0.3s)
- Footer links: opacity 0.7 → 1 (transition 0.3s)

### Scroll Indicator
```css
@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(6px); }
}
animation: bounce 2s infinite;
```

---

## Адаптивность

**Единственный breakpoint: 768px**

| Элемент | Desktop | Mobile (≤768px) |
|---------|---------|-----------------|
| Nav padding | 40px 60px | 24px |
| Nav links | Видимы | Скрыты (display: none) |
| Hero headline | clamp до 96px | 48px |
| Carousel arrows | 52x52px | 40x40px |
| Carousel transition | 1s | 0.8s |
| Ritual layout | Flex row (50/50) | Flex column, video 50vh |
| Ritual padding | 120px 60px | 60px 24px |
| Testimonial cards | min-width 320px | min-width 280px |
| Collection padding | 120px 60px | 80px 24px |
| Process headline | clamp до 80px | 36px |
| Footer grid | 4 columns | 2 columns |
| Footer padding | 80px 60px | 60px 24px |
| Brand title | clamp до 200px | 48px, wrap |

---

## Видео-ассеты

Используй бесплатные видео с Pexels. Вот конкретные URL (проверь доступность, при необходимости найди замены на pexels.com по запросу "perfume", "fragrance", "lavender field", "laboratory"):

**Hero slides (3 видео с парфюмом):**
```
Slide 1 (Oud Noir — тёмный, дымный):
https://videos.pexels.com/video-files/5765290/5765290-uhd_2560_1440_24fps.mp4

Slide 2 (Rose Velvet — розы, нежность):
https://videos.pexels.com/video-files/4488286/4488286-uhd_2560_1440_25fps.mp4

Slide 3 (Amber Santal — тёплый, янтарный):
https://videos.pexels.com/video-files/5765284/5765284-uhd_2560_1440_24fps.mp4
```

**Ritual section (нанесение парфюма):**
```
https://videos.pexels.com/video-files/7517568/7517568-uhd_2560_1440_25fps.mp4
```

**Process sections (3 видео):**
```
Сбор ингредиентов (цветы/поля):
https://videos.pexels.com/video-files/5765274/5765274-uhd_2560_1440_24fps.mp4

Дистилляция (лаборатория):
https://videos.pexels.com/video-files/8721946/8721946-uhd_2560_1440_24fps.mp4

Купаж (работа парфюмера):
https://videos.pexels.com/video-files/7517562/7517562-uhd_2560_1440_25fps.mp4
```

> **ВАЖНО:** Если какой-то URL не загружается — зайди на https://www.pexels.com/search/videos/perfume/ и найди замену. Видео должно быть: высокое качество, горизонтальное, атмосферное (slow motion, мягкий свет, close-up). Подставь прямой URL на .mp4 файл.
>
> **Альтернатива:** Если не удаётся получить рабочие URL видео — используй CSS-градиенты как placeholder-фоны:
> - Slide 1: `linear-gradient(135deg, #0A0A0A 0%, #1A1A2E 50%, #0A0A0A 100%)`
> - Slide 2: `linear-gradient(135deg, #1A0A0A 0%, #2E1A1A 50%, #0A0A0A 100%)`
> - Slide 3: `linear-gradient(135deg, #0A0A00 0%, #2E2A1A 50%, #0A0A0A 100%)`
> - Process/Ritual: аналогичные тёмные градиенты с тематическим оттенком
> Пометь как `[PLACEHOLDER]` в комментариях.

---

## Критерии качества

1. **Роскошь** — сайт должен ощущаться как бутик нишевой парфюмерии
2. **Кинематографичность** — видео-фоны с overlay создают атмосферу тайны и элегантности
3. **Типографика** — Playfair Display italic в заголовках = элегантность; Inter в body = читаемость
4. **Палитра** — gold + deep black + тёплый кремовый на светлых секциях
5. **Анимации** — плавные, неспешные (0.8-1s), создают ощущение luxury
6. **Чистый код** — компоненты изолированы, данные вынесены в `content.ts`, CSS-переменные
7. **Адаптивность** — корректное отображение на мобильных (768px breakpoint)
8. **Семантика** — `<nav>`, `<section>`, `<footer>`, `<h1>`-`<h2>`

---

## Инструкции по выполнению

1. Создай проект: `npm create vite@latest . -- --template react-ts`
2. Подключи Google Fonts в `index.html` (Playfair Display + Inter), установи `lang="ru"`
3. Создай `src/data/content.ts` со всеми данными (тексты, URL видео)
4. Создай `src/styles/global.css` с полной дизайн-системой
5. Создай `src/hooks/useReveal.ts` — IntersectionObserver, threshold 0.15
6. Создай все 7 компонентов
7. Собери в `App.tsx`
8. Запусти dev-сервер, проверь каждую секцию:
   - Hero carousel крутится, видео играют
   - Ritual section: текст слева, видео справа, reveal-анимации работают
   - Testimonials: карточки скроллятся горизонтально, hover поднимает
   - Process sections: fullscreen видео с overlay, текст по центру
   - Footer: 4 колонки, бренд-надпись, кнопка «Написать нам»
   - Адаптив: на 768px всё перестраивается
9. Если видео не загружается — подставь градиентные placeholder'ы

**Язык сайта: русский. Все тексты на русском.**

**Не добавляй ничего лишнего.** Делай ровно то, что описано — не больше и не меньше.
