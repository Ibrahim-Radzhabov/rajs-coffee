# Промпт для создания премиального лендинга кофейного бренда

> Этот промпт предназначен для Claude Code 4.6. Скопируй целиком и вставь как задачу.

---

## Задача

Создай с нуля одностраничный лендинг премиального кофейного бренда **"Raj's Coffee"** — React + TypeScript + Vite. Визуально роскошный, кинематографичный, с видео-фонами и анимациями. Никаких UI-библиотек. Только чистый CSS.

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
--color-caramel: #C4A484;       /* Акцент — метки, звёзды, CTA */
--color-dark-brown: #2C1810;    /* Фон ritual-секции */
--color-bg-light: #FAFAFA;      /* Фон testimonials и collection */
--color-text-dark: #121212;     /* Текст на светлом фоне */
--color-text-secondary: #444;   /* Вторичный текст */
--color-text-muted: #888;       /* Приглушённый текст */
--color-border: #E5E5E5;        /* Границы карточек */
```

- Фон body: `#000`
- Основной текст: `#FFF` (на тёмных секциях)

### Типографика

| Элемент | Шрифт | Размер | Стиль |
|---------|-------|--------|-------|
| Заголовки секций | Playfair Display | clamp(36px, 5vw, 56px) | italic, 700 |
| Hero headline | Playfair Display | clamp(56px, 8vw, 96px) | italic, 700 |
| Process headline | Playfair Display | clamp(48px, 6vw, 80px) | italic |
| Логотип | Playfair Display | 32px | italic, 700 |
| Метки (labels) | Inter | 11-13px | uppercase, letter-spacing 0.15-0.25em, 600 |
| Основной текст | Inter | 15-16px | line-height 1.6-1.7 |
| Навигация | Inter | 14px | uppercase, letter-spacing 0.1em, 500 |

### Эффекты

- **Glassmorphism на CTA кнопках:** `background: rgba(255,255,255,0.15)`, `backdrop-filter: blur(10px)`, `border: 1px solid rgba(255,255,255,0.25)`
- **Hover на карточках:** `transform: translateY(-5px)`, `box-shadow: 0 10px 30px rgba(0,0,0,0.05)`
- **Scroll reveal:** элементы появляются снизу с `opacity: 0 → 1`, `translateY(30px → 0)`, длительность 0.8s
- **Видео-оверлей:** `rgba(0,0,0,0.4)` поверх видео для читаемости текста

---

## Секции (сверху вниз)

### 1. Navbar

- `position: absolute`, `top: 0`, `width: 100%`, `z-index: 100`
- Padding: `40px 60px`
- `pointer-events: none` на контейнере, `auto` на дочерних
- **Слева:** логотип "Raj's Coffee" — Playfair Display, italic, 32px, белый
- **Центр:** 4 ссылки — HOME, SHOP, JOURNAL, STORIES (uppercase, 14px, белый с opacity 0.7, hover → 1)
- Активная ссылка: белый + подчёркивание (::after pseudo-element, 2px, bottom -8px)
- **Справа:** иконка корзины (SVG, 24x24)

### 2. Hero Carousel

- `height: 100vh`, `overflow: hidden`, `position: relative`
- **3 слайда**, переключаются автоматически каждые 8 секунд
- Каждый слайд:
  - Видео-фон на весь экран (`object-fit: cover`, autoplay, loop, muted)
  - Активный слайд: `opacity: 1`, остальные: `opacity: 0` (transition 0.8s)
  - Контент разделён на **top-left** и **bottom-right**
  - **Top-left:** метка (caramel), заголовок (огромный, italic), слоган (italic, поменьше)
  - **Bottom-right:** описание, цена (крупная, opacity 0.3), единица измерения, CTA-кнопка (glassmorphism)
- **Навигация:**
  - Стрелки влево/вправо: круглые кнопки 56x56px по краям (`backdrop-filter: blur`)
  - Точки-пагинация внизу (12px круги, активная → 32px ширина, белая)
  - Индикатор скролла: текст "Scroll to explore" + стрелка с bounce-анимацией (2s infinite)

**Данные слайдов:**

```typescript
const slides = [
  {
    label: 'SIGNATURE BLEND',
    headline: 'Dark Espresso',
    tagline: 'Bold, intense, unforgettable.',
    description: 'Rich Arabica beans roasted to perfection for a deep, robust flavor that awakens your senses.',
    price: '₹899',
    unit: 'per 250g bag',
    cta: 'Shop Dark Espresso',
    video: '/videos/dark-espresso.mp4',  // используй placeholder
  },
  {
    label: 'PREMIUM ROAST',
    headline: 'Vanilla French',
    tagline: 'Smooth, sweet, elegant.',
    description: 'Velvety French roast kissed with natural Madagascar vanilla for a luxurious morning ritual.',
    price: '₹999',
    unit: 'per 250g bag',
    cta: 'Shop Vanilla French',
    video: '/videos/vanilla-french.mp4',
  },
  {
    label: 'SEASONAL FAVORITE',
    headline: 'Hazelnut Brew',
    tagline: 'Nutty, warm, comforting.',
    description: 'European hazelnut meets medium roast for a cozy, aromatic experience perfect for any time of day.',
    price: '₹999',
    unit: 'per 250g bag',
    cta: 'Shop Hazelnut Brew',
    video: '/videos/hazelnut-brew.mp4',
  },
]
```

### 3. Ritual Section (About)

- `min-height: 100vh`, `background: #2C1810`
- **Flex row:** левая и правая половины (50/50)
- **Левая (text):**
  - Padding: `120px 60px`
  - Вертикально по центру (`justify-content: center`)
  - Метка: "THE RITUAL" (caramel, 11px, uppercase)
  - Заголовок: "Perfect Pour, Every Time" (clamp 40-64px, italic, белый)
  - Текст: "Coffee isn't just a beverage; it's a moment of pause in a chaotic world. Watch as we master the art of the pour, delivering liquid gold straight to your cup." (16px, opacity 0.75, max-width 420px)
  - CTA: "Experience It" + стрелка (caramel, uppercase, hover → gap увеличивается)
  - **Все текстовые элементы** имеют класс `.reveal` для scroll-анимации
- **Правая (video):** видео на всю высоту, `object-fit: cover`, `position: absolute` внутри relative-контейнера
- Используй `IntersectionObserver` (threshold 0.15) для запуска анимаций

### 4. Testimonials

- `background: #FAFAFA`, `padding: 120px 0`, `color: #121212`
- Заголовок: "What Our Customers Say" (italic, serif, centered)
- **Горизонтальный скролл:** `overflow-x: auto`, `scroll-snap-type: x mandatory`, скрытый scrollbar
- **Карточки (min-width 320px, max-width 400px):**
  - Белый фон, `border: 1px solid #E5E5E5`, `border-radius: 4px`
  - Padding: 32px, flex-column, gap 16px
  - **Header:** имя (bold, 14px) + "VERIFIED CUSTOMER" badge (10px, uppercase, с галочкой SVG)
  - **Stars:** ★★★★★ в цвете caramel
  - **Цитата:** 15px, line-height 1.6, color #444
  - **Дата:** 12px, #888, right-align
  - **Hover:** translateY(-5px), shadow

**Данные отзывов:**

```typescript
const testimonials = [
  { name: 'Shaunak Mazumder', rating: 5, text: '"Well rounded coffee - always tastes good. More options for delivery..."', date: '3 days ago' },
  { name: 'Anonymous', rating: 5, text: '"Wonderfully fresh coffee beans with amazing flavour! The aroma alone fills the room..."', date: '1 week ago' },
  { name: 'Birgitte Woehlk', rating: 5, text: '"I\'ve stopped going out to get a coffee because none compares to the amazing coffee I can make at home..."', date: '1 week ago' },
  { name: 'Alison Allen', rating: 5, text: '"I bought the coffee over Christmas and it still arrived in good time. The coffee grinds well..."', date: '1 week ago' },
]
```

### 5. Collection Section

- `background: #FAFAFA`, `padding: 120px 60px`, `text-align: center`
- Метка: "OUR COLLECTION" (caramel, uppercase)
- Заголовок: "Discover Our Coffees" (italic, serif)
- Подтекст: "From bold espressos to smooth vanilla blends, find your perfect cup." (16px, #444, max-width 500px)

### 6. Process Sections (×3)

- Каждая секция: `height: 100vh`, fullscreen
- **Структура каждой:**
  - Видео-фон (autoplay, loop, muted, `object-fit: cover`)
  - Overlay div: `rgba(0,0,0,0.4)`, z-index 1
  - Content div: z-index 2, `text-align: center`, `max-width: 800px`
  - Метка → Заголовок → Описание
- **3 секции:**
  1. Label: "THE PROCESS", Headline: "Masterfully Roasted", Text: описание обжарки
  2. Label: "PRECISION", Headline: "The Perfect Grind", Text: описание помола
  3. Label: "LIQUID GOLD", Headline: "The Extraction", Text: описание экстракции

### 7. Footer

- `background: #000`, `padding: 80px 60px 40px`
- **Grid 4 колонки** (2 на мобильном):
  1. **Services:** Wholesale, Door Coffee Bar, Subscriptions, Gifts
  2. **Get In Touch:** Contact, Opportunities, Where to Drink
  3. **Connect:** Instagram, Facebook, WhatsApp
  4. **Pay Safely:** VISA, MC, AMEX, PAYPAL (badges с рамкой)
- Заголовки колонок: 11px, uppercase, #888, letter-spacing 0.2em
- Ссылки: 15px, opacity 0.8, hover → белый
- **Brand title:** "RAJ'S COFFEE" — `clamp(80px, 15vw, 200px)`, Playfair Display, bold, white, centered
- **Chat button:** "Chat with us" + иконка, rounded (24px), полупрозрачный фон

---

## Анимации и взаимодействия

### Scroll Reveal (хук `useReveal`)
```
Начальное состояние:  opacity: 0; transform: translateY(30px);
Видимое состояние:    opacity: 1; transform: translateY(0);
Transition:           0.8s ease
Trigger:              IntersectionObserver, threshold 0.15
```

Применяй класс `.reveal` к элементам, которые должны появляться при скролле. При пересечении viewport добавляй класс `.visible`.

### Карусель
- Auto-advance каждые 8 секунд
- Смена слайда: `opacity` transition 0.8s
- Неактивные слайды: `pointer-events: none`
- При клике на стрелку/точку — переход к конкретному слайду

### Hover-эффекты
- Навигация: color transition 0.3s
- CTA кнопки: фон становится ярче, стрелка сдвигается вправо на 4px
- Testimonial cards: поднимаются вверх на 5px с тенью
- Ritual CTA: gap увеличивается с 8px до 14px
- Footer links: цвет → белый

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
| Carousel arrows | 56x56px | 44x44px |
| Ritual layout | Flex row (50/50) | Flex column, video 50vh |
| Ritual padding | 120px 60px | 60px 24px |
| Testimonial cards | min-width 320px | min-width 280px |
| Collection padding | 120px 60px | 80px 24px |
| Footer grid | 4 columns | 2 columns |
| Footer padding | 80px 60px | 60px 24px |
| Brand title | clamp до 200px | 48px, wrap |

---

## Видео-ассеты

Так как видео — ключевой визуальный элемент, используй один из вариантов:

**Вариант A (рекомендуемый):** Используй реальные видео с оригинального сайта:
```
https://jazzy-frangipane-8ec8f5.netlify.app/videos/dark-espresso-shot.mp4
https://jazzy-frangipane-8ec8f5.netlify.app/videos/vanilla-french-complete.mp4
https://jazzy-frangipane-8ec8f5.netlify.app/videos/hazelnut-brew-complete.mp4
https://jazzy-frangipane-8ec8f5.netlify.app/videos/coffee-dripping.mp4
https://jazzy-frangipane-8ec8f5.netlify.app/videos/coffee-roasting.mp4
https://jazzy-frangipane-8ec8f5.netlify.app/videos/coffee-grinding.mp4
https://jazzy-frangipane-8ec8f5.netlify.app/videos/coffee-extraction.mp4
```

**Вариант B (offline):** Замени видео на статичные градиентные фоны в тёплых кофейных тонах, пометь как `[PLACEHOLDER]`.

---

## Критерии качества

1. **Визуально роскошный** — сайт должен ощущаться как премиальный бренд
2. **Кинематографичный** — видео-фоны создают атмосферу
3. **Типографика** — Playfair Display italic доминирует в заголовках, создаёт элегантность
4. **Цветовая палитра** — тёплые тона (caramel, dark brown) + контрастный белый текст
5. **Плавные анимации** — scroll reveals, hover transitions, carousel fade
6. **Чистый код** — компоненты изолированы, данные вынесены в `content.ts`
7. **Адаптивность** — корректное отображение на мобильных
8. **Семантический HTML** — `<nav>`, `<section>`, `<footer>`, `<h1>`-`<h2>`

---

## Инструкции по выполнению

1. Создай проект: `npm create vite@latest . -- --template react-ts`
2. Подключи Google Fonts в `index.html`
3. Создай `src/data/content.ts` со всеми данными
4. Создай `src/styles/global.css` с полной дизайн-системой
5. Создай `src/hooks/useReveal.ts`
6. Создай все 7 компонентов
7. Собери в `App.tsx`
8. Проверь: hero carousel работает, scroll reveals срабатывают, hover-эффекты на месте, адаптивность
9. Исправь любые проблемы

**Не добавляй ничего лишнего.** Никаких дополнительных библиотек, никаких фич, которых нет в описании. Делай ровно то, что описано — не больше и не меньше.
