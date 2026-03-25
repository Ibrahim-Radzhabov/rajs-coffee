# Raj's Coffee -- лендинг премиальной кофейни

Одностраничный сайт для кофейни Raj's Coffee. Видео-карусель на главном экране, секции с процессом обжарки, коллекцией сортов и отзывами. Полностью статический фронтенд без бэкенда.

## Стек

| Технология | Зачем |
|---|---|
| React 18 | Компонентная архитектура, декларативный UI |
| TypeScript | Типизация пропсов и данных |
| Vite | Быстрая сборка и HMR при разработке |
| Vanilla CSS | Стили без лишних зависимостей |

## Запуск

```bash
npm install
npm run dev        # dev-сервер на http://localhost:5173
npm run build      # продакшен-сборка в dist/
```

## Структура

```
src/
  App.tsx                         # корневой компонент, собирает все секции
  main.tsx                        # точка входа, рендер в DOM
  vite-env.d.ts                   # типы Vite
  components/
    Navbar.tsx                    # фиксированная навигация с логотипом
    HeroCarousel.tsx              # карусель из трёх видео с автопрокруткой
    RitualSection.tsx             # секция «ритуал» — текст + видео
    CollectionSection.tsx         # коллекция сортов кофе
    ProcessSection.tsx            # три полноэкранных видео про обжарку
    Testimonials.tsx              # горизонтальная прокрутка отзывов
    Footer.tsx                    # подвал с навигацией в четыре колонки
  data/
    content.ts                    # весь текстовый контент и ссылки на видео
  hooks/
    useReveal.ts                  # Intersection Observer для анимаций при скролле
  styles/
    global.css                    # все стили проекта
index.html                        # HTML-шаблон
vite.config.ts                    # конфигурация Vite
tsconfig.json                     # конфигурация TypeScript
```

## Лицензия

MIT
