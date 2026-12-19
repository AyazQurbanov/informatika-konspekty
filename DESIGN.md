---
name: Справочник по информатике — Инженерный атлас
description: Строгий матовый технический справочник конспектов по информатике (Read Mode) в палитре Mineral Paper & Prussian Slate / Carbon Graphite & Blueprint Steel.
colors:
  prussian-cobalt: "#1d4b7a"
  prussian-cobalt-deep: "#143659"
  cobalt-wash: "#dce7f3"
  signal-vermilion: "#b53d1e"
  blueprint-steel: "#74aae8"
  blueprint-steel-bright: "#98c1f0"
  blueprint-wash: "#1b2d42"
  muted-terracotta: "#f08a65"
  mineral-paper: "#f4f4f1"
  matte-chrome-light: "#e7e9e4"
  sheet-white: "#ffffff"
  recessed-mineral: "#eceee9"
  ink-heading-light: "#11161c"
  ink-body-light: "#222933"
  ink-muted-light: "#4b5665"
  border-subtle-light: "#d5d9d2"
  border-default-light: "#b8c0b8"
  border-strong-light: "#727d89"
  carbon-graphite: "#121519"
  matte-chrome-dark: "#171b21"
  surface-graphite: "#1c2129"
  subtle-graphite: "#232a34"
  ink-heading-dark: "#edf1f5"
  ink-body-dark: "#cdd5df"
  ink-muted-dark: "#96a3b3"
  border-subtle-dark: "#28303c"
  border-default-dark: "#364150"
  border-strong-dark: "#68778c"
  pine-ink: "#1b5a38"
  pine-wash: "#eaf3ed"
  plum-ink: "#4d3070"
  plum-wash: "#f1edf6"
  amber-ink: "#8a460e"
  amber-wash: "#faf1e6"
  crimson-ink: "#9b1f24"
  crimson-wash: "#f9ecec"
typography:
  display:
    fontFamily: "\"IBM Plex Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "clamp(1.75rem, 2.5vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.16
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "\"IBM Plex Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  title:
    fontFamily: "\"IBM Plex Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "\"IBM Plex Sans\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.66
  mono:
    fontFamily: "\"IBM Plex Mono\", Consolas, \"Cascadia Mono\", ui-monospace, monospace"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  none: "0px"
  xs: "2px"
  sm: "3px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
components:
  button-primary:
    backgroundColor: "{colors.prussian-cobalt}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.sm}"
    padding: "9px 16px"
  button-primary-hover:
    backgroundColor: "{colors.prussian-cobalt-deep}"
    textColor: "{colors.sheet-white}"
  button-secondary:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink-heading-light}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "34px"
  filter-tab-active:
    backgroundColor: "{colors.prussian-cobalt}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.xs}"
    padding: "0 10px"
    height: "34px"
  search-input:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink-heading-light}"
    rounded: "{rounded.sm}"
    padding: "6px 34px 6px 32px"
    height: "36px"
---

# Design System: Справочник по информатике — Инженерный атлас

## Overview

**Creative North Star: «Инженерный атлас / Строгий технический мануал»**

Дизайн-система превращает учебный справочник по информатике в спокойный, собранный, приборно точный технический мануал в режиме чтения (**Read Mode**). Визуальный характер выражен в архитектурном каркасе — матовой боковой панели, верхней панели инструментов, оглавлении, таблицах, диаграммах, формульных блоках и режиме активного повторения, — тогда как сама колонка чтения остаётся спокойной, высококонтрастной и свободной от визуального шума.

Система синтезирует сильные конструктивные принципы трёх школ без буквального копирования ни одной из них:
- **От Fluent / WinUI:** многоуровневые плотные матовые плоскости (`page` → `chrome` → `surface` → `subtle`), тонкие `1px`-разделители, решительный вертикальный `3px`-индикатор активного пункта навигации и `2px`-индикатор в оглавлении. *Отброшено:* `backdrop-filter`, акриловая полупрозрачность, «мыльный» хром.
- **От Nothing OS:** приборная дисциплина отступов, табличные цифры (`tabular-nums`), жёсткая сетка, точные индексы (`01`–`11`) и механические клавиши `<kbd>`. *Отброшено:* монохромная стерильность чёрно-красного HUD, dot-matrix заголовки.
- **От Material Design 3:** ясная тональная иерархия поверхностей и предсказуемые состояния `hover / active / focus / disabled`. *Отброшено:* дутые скругления `14–32px`, пухлые пилюльные кнопки и пастельные пятна.

**Key Characteristics:**
- Стопроцентно непрозрачные матовые поверхности (ноль `backdrop-filter` во всём CSS).
- Строгая палитра «чернильных» оттенков в обеих темах с проверенным контрастом WCAG AA/AAA (`5.2:1–16.5:1` для текста, `≥3.5:1` для активных границ).
- Архитектурная лестница углов (`0px` / `2px` / `3px`) и один фирменный срезанный угол (`clip-path`) исключительно на эмблеме `01` и favicon.
- Единая кириллическая гарнитура `IBM Plex Sans` + `IBM Plex Mono` с уважением к `--read-scale` (`0.92 / 1 / 1.1 / 1.2`).
- Ноль сборщиков и фреймворков: чистые HTML / CSS / JS, полная сохранность 11 тем, 16 SVG-диаграмм, 43 CSS-классов, 13 переменных SVG и 26 RGB-примеров в `glava3-kodirovanie.js`.

## Colors

Палитра отказывается от старого бирюзового teal и от плоского чёрно-белого минимализма в пользу глубоких «чернильных» цветов с ясной тональной ступенькой между фоном чтения, матовым хромом и карточками контента.

### Primary
- **Prussian Cobalt (Light)** (`#1d4b7a`, hover `#143659`, soft `#dce7f3`, ink `#ffffff`): основной акцент для ссылок, активной навигации, кнопки «Продолжить», активного фильтра, полосы прогресса чтения и ключевых узлов SVG (`8.15:1` на фоне страницы, `8.98:1` на белом).
- **Blueprint Steel (Dark)** (`#74aae8`, hover `#98c1f0`, soft `#1b2d42`, ink `#0d151f`): стальной чертёжный акцент для тёмной темы (`7.55:1` на графите `#121519`, `7.57:1` с текстом `#0d151f`).

### Secondary
- **Signal Vermilion (Light)** (`#b53d1e`, `5.22:1` на фоне страницы) / **Muted Terracotta (Dark)** (`#f08a65`, `7.44:1` на графите): сдержанный сигнальный акцент исключительно для ключевых фактов `.hl`, акцентных кривых в SVG-диаграммах и раскрытых `.hl.recall`.

### Semantic Registers
Все 5 семантических регистров (`.box-green`, `.box-blue`, `.box-purple`, `.box-warn`, `.box-rose`, `.callout-*`, `.tag-*`, `.svg-box-*`) строятся как матовые тонированные блоки с **полной `1px`-рамкой** (без толстых левых полос) и контрастом текста `≥6.3:1`:
- **Positive (Deep Pine):** Light `#1b5a38` на `#eaf3ed` (рамка `#aecfb9`) · Dark `#6dd29b` на `#13251d` (рамка `#254b39`).
- **Info (Prussian Slate):** Light `#1d4b7a` на `#ebf1f8` (рамка `#b2c7df`) · Dark `#7cb4f0` на `#152334` (рамка `#294666`).
- **Alt (Deep Plum-Slate):** Light `#4d3070` на `#f1edf6` (рамка `#c9b9df`) · Dark `#c1a7eb` на `#201a30` (рамка `#3e315c`).
- **Warn (Burnt Amber):** Light `#8a460e` на `#faf1e6` (рамка `#e0bd93`) · Dark `#f0b46c` на `#291e12` (рамка `#523b21`).
- **Danger (Brick Crimson):** Light `#9b1f24` на `#f9ecec` (рамка `#dfb0b2`) · Dark `#f29195` на `#2a1618` (рамка `#552b30`).

### Neutral
- **Light — Mineral Paper & Prussian Slate:** фон чтения `#f4f4f1`, матовый хром сайдбара и шапки `#e7e9e4`, чистый лист таблиц и схем `#ffffff`, шапки таблиц и рецессивные поля `#eceee9`, hover `#dfe3dc`. Текст: заголовки `#11161c` (`16.49:1`), основной `#222933` (`13.30:1`), вторичный `#4b5665` (`6.09–6.76:1`), вспомогательный `#535f6f` (`5.31–5.89:1`). Границы: `#d5d9d2` / `#b8c0b8` / `#727d89`.
- **Dark — Carbon Graphite & Blueprint Steel:** фон чтения `#121519` (без `#000000` во избежание галяции текста), матовый хром `#171b21`, поверхности `#1c2129`, рецессивные поля `#232a34`, hover `#2a3340`. Текст: заголовки `#edf1f5` (`16.13:1`), основной `#cdd5df` (`12.36:1`), вторичный `#96a3b3` (`5.64–7.14:1`), вспомогательный `#8b98a9` (`5.51:1`). Границы: `#28303c` / `#364150` / `#68778c`.

**The Solid Chrome Rule.** Верхняя панель `.topbar` и боковой рельс `.sidebar` всегда непрозрачны (`--bg-chrome`) и отделены от поля чтения (`--bg-page`) чётким `1px`-швом (`--border-default`). `backdrop-filter` запрещён.

## Typography

**Display & Body Font:** `IBM Plex Sans` (`400, 500, 600, 700, italic 400`, полная кириллица `А–Я, а–я, ё, №, «», —`) с системным фолбэком `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`.
**Code / Data Font:** `IBM Plex Mono` (`400, 500, 600`, полная кириллица) с фолбэком `Consolas, "Cascadia Mono", ui-monospace, monospace`.

**Character:** Инженерная ясность без декоративных засечек и мягкой округлости. Единая оптическая матрица `IBM Plex` делает переходы между русским текстом, формулами, бинарными/hex-кодами и клавишами визуально бесшовными.

### Hierarchy
- **Display (`h1`)** (`700`, `clamp(1.75rem, 2.5vw, 2.25rem)`, `1.16`, `-0.025em`): заголовки главной и тем, `text-wrap: balance`.
- **Headline (`h2`)** (`600`, `calc(1.375rem * var(--read-scale))`, `1.25`, `-0.015em`): разделы конспекта и секции каталога.
- **Title (`h3`)** (`600`, `calc(1.0625rem * var(--read-scale))`, `1.3`): подзаголовки с более щедрым отступом сверху (`28px`), чем снизу (`12px`).
- **Body** (`400`, `calc(1rem * var(--read-scale))`, `1.66`, `max-width: 70ch`): основной учебный текст, `sub`/`sup` с `line-height: 0`, чтобы степени и основания систем счисления не ломали интерлиньяж.
- **Mono / Technical** (`500–600`, `IBM Plex Mono`, `tabular-nums`): исключительно код, формулы, основания систем счисления, клавиши `kbd`, индексы тем `01–11`, счётчики и эмблема `01`.

**The No-Costume Monospace Rule.** Моноширинная гарнитура никогда не используется для заголовков разделов или обычных абзацев.

## Layout

- **Каркас:** фиксированный левый рельс навигации (`284px`) + рабочая область с липкой шапкой (`56px`) и `2px`-полосой прогресса чтения по нижнему краю.
- **Колонка чтения:** `max-width: 70ch` (в пределах `65–72ch`) + правое липкое оглавление (`236px`, зазор `40px`) в `.reading-grid`.
- **Ритм отступов:** сетка `4px / 8px` (`--space-1`..`--space-16`), у заголовков верхний отступ всегда больше нижнего.
- **Адаптивные брейкпоинты:**
  - `≤1240px`: правое оглавление переходит в складной блок `.mobile-toc` в начале темы.
  - `≤960px`: сайдбар сворачивается в выдвижную матовую шторку (`min(86vw, 312px)`) с затемнением `--scrim`.
  - `≤640px`: печать и кнопки шрифта из шапки уходят в `.mobile-font-row` внизу шторки, сенсорные цели `≥44px`, фильтры прокручиваются горизонтально внутри `.filter-strip`, инлайн-ширины ячеек таблиц сбрасываются (`width: auto !important`), таблицы и `.path-box` прокручиваются строго внутри контейнеров без горизонтального скролла страницы.
  - `≤520px`: кнопки меню и темы переходят в компактный `44×44` иконочный режим (с `aria-label`), сохраняя «Повторение» читаемым на `375px`.

## Elevation & Depth

Система **плоская по умолчанию**: иерархия передаётся тональным сдвигом непрозрачных плоскостей и `1px`-разделителями, а не размытыми тенями.
- **Статические панели, таблицы, выноски, схемы:** ноль размытых теней, чёткая `1px`-рамка (`--border-default` / семантическая рамка).
- **Всплывающие слои (только мобильная шторка и `.back-to-top`):** `--shadow-md` (`0 4px 14px rgba(17, 22, 28, 0.11)` в светлой теме, `0 6px 20px rgba(0, 0, 0, 0.45)` в тёмной).

**The Flat-By-Default Rule.** Тени используются только для слоёв, физически перекрывающих страницу; декоративные цветные ореолы и нулевые нео-бруталистские тени (`4px 4px 0`) запрещены.

## Shapes

Чёткая геометрическая лестница острых углов:
- **`0px` (`--radius-none`):** каркас приложения, стыки сайдбара и шапки, полосы прогресса, индикаторы активной навигации, печатные листы.
- **`2px` (`--radius-xs`):** таблицы (`.table-scroll`), выноски, семантические блоки, `.diagram-figure`, `.flow-chain`, `.path-box`, строки индекса каталога, вкладки фильтров, карточки поиска, маски режима повторения, `<details>` самопроверки.
- **`3px` (`--radius-sm`):** кнопки `.btn`, поле поиска `.search-input`, клавиши `kbd`, `.chip`, `.back-to-top`.
- **`999px` (`--radius-pill`):** зарезервировано строго под микро-индикаторы (не применяется на кнопках, фильтрах, тегах и карточках).
- **Единственный фирменный скос:** `.brand-mark` (`01`) и SVG favicon используют `polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 0 100%)` — один срез правого верхнего угла, не повторяемый на остальных элементах.

## Components

### Navigation (Sidebar & Right TOC)
- Плотный матовый рельс (`--bg-chrome`), активный пункт выделен тональной подложкой (`--bg-active`), текстом `--accent` и вертикальным `3px`-индикатором Fluent по левому краю (в правом TOC — `2px`-штрих на оси разделителя).

### Home Course Index (Главная без 4 KPI-плиток)
- Редакционный заголовок `h1`, вводный абзац с клавишей `<kbd>/</kbd>`, кнопка «Продолжить / Начать» + компактная инлайн-строка прогресса (`Изучено X / 11`, разделы, вопросы, `4px`-полоса).
- Однострочный сегментированный ряд острых вкладок-фильтров (`2px`) с табличными счётчиками.
- Структурированный реестр тем (`.topic-list`): строки с нумерацией `01`–`11`, разделителями `1px`, статусом «Изучено» (`2px`), счётчиками разделов/вопросов и скользящим `3px`-индикатором при наведении.

### Active Recall Mode (`.recall-mode .recall`)
- Скрытые фрагменты оформлены как чертёжный штрихованный трафарет (SVG-штриховка `8×8px` поверх `--recall-bg` + `inset 0 0 0 1px var(--border-strong)`, радиус `2px`, `box-decoration-break: clone`) без вертикального сдвига строки (`0px` скачка высоты).
- Раскрытие переводит фрагмент в чёткую подложку `--bg-active` с рамкой `--semantic-info-border` (или тёплый регистр для `.hl.recall.revealed`); поддержаны клик и клавиатура (`Enter` / `Space`).

### Diagrams (`.diagram-figure`)
- Единственный элемент с деликатной технической точечной сеткой (`radial-gradient` шаг `16px`, `--diagram-grid`), строгая `1px`-рамка (`2px` радиус) и сплошная подпись `<figcaption>` на `--bg-subtle`.
- Все 16 SVG-диаграмм и 12 `.svg-*` классов адаптированы к обеим темам, `isolation: isolate` гарантирует чистый `mix-blend-mode` в RGB/CMYK-диаграмме.

### Keyboard Keys (`kbd`), Code, Tables & Quiz
- `<kbd>`: механическая клавиша (`3px`, `border-bottom-width: 2px`, `--border-strong`, `IBM Plex Mono`).
- Таблицы: обёрнуты в `.table-scroll` (`2px`), табличные цифры, плотный матовый hover строки.
- Самопроверка (`<details class="quiz-item">`): нумерация `01`–`08` в `IBM Plex Mono`, строгий индикатор `Ответ / Скрыть` (`2px`), акцентная рамка при раскрытии.
- Системные поверхности: `::selection`, `caret-color`, `:focus-visible`, кастомные скроллбары, `prefers-reduced-motion` и чистый `@media print` под лист A4 (без хрома и точечной сетки).

## Do's and Don'ts

### Do:
- **Do** сохранять все поверхности каркаса плотными и матовыми (`--bg-chrome`, `--bg-page`, `--bg-surface`), разделяя уровни `1px`-линиями.
- **Do** использовать `--radius-xs` (`2px`) для структурных контейнеров и `--radius-sm` (`3px`) для интерактивных контролов.
- **Do** держать контраст обычного текста `≥4.5:1` и активных границ `≥3:1` в обеих темах и синхронизировать `meta[name="theme-color"]` с `--bg-chrome`.
- **Do** уважать `--read-scale`, `tabular-nums` и `prefers-reduced-motion`.

### Don't:
- **Don't** добавлять `backdrop-filter`, полупрозрачную шапку, градиентный текст или цветное свечение.
- **Don't** ставить надзаголовки (eyebrow/kicker) над заголовками и возвращать 4-колоночную KPI-панель или одинаковую сетку карточек с иконками на главной.
- **Don't** использовать толстые цветные полосы слева у выносок (`.callout-*`, `.box-*`) — только полная `1px`-рамка.
- **Don't** заменять SVG-иконки на эмодзи и не редактировать учебный контент и 26 RGB hex-кодов внутри `topics/*.js`.

---

## Отличия от предыдущей версии

| Аспект | Предыдущая версия (Baltic Mist) | Новая версия (Инженерный атлас) |
|---|---|---|
| **Палитра (Light)** | Baltic Mist / Deep Teal (`#f6faf9`, `#0f766e`, `#c2410c`) | Mineral Paper & Prussian Slate (`#f4f4f1`, `#e7e9e4`, `#1d4b7a`, `#b53d1e`) |
| **Палитра (Dark)** | Deep Ocean Studio (`#0d1619`, `#2dd4bf`, `#fb923c`) | Carbon Graphite & Blueprint Steel (`#121519`, `#171b21`, `#74aae8`, `#f08a65`) |
| **Шапка `.topbar`** | Полупрозрачная с `backdrop-filter: blur(8px)` | Сплошная матовая (`--bg-chrome`), `0px` размытия |
| **Геометрия углов** | Мягкие скругления `6 / 10 / 14 / 999px` | Острые архитектурные `0 / 2 / 3px` + единичный скос на `01` и favicon |
| **Шрифты** | `Manrope` + `Inter` + `JetBrains Mono` | `IBM Plex Sans` + `IBM Plex Mono` (полная кириллица) |
| **Главная страница** | 4-колоночная полоса метрик + 3-колоночная сетка карточек + пилюли фильтров | Компактный инлайн-прогресс + острые вкладки фильтров + реестр тем `01–11` |
| **Навигация и TOC** | Тональная заливка без индикатора | Fluent `3px`-индикатор в сайдбаре и `2px`-штрих в правом оглавлении |
| **Режим повторения** | Гладкая серая плашка, сброс в прозрачный фон | Чертёжная SVG-штриховка (`2px`, без скачка высоты), чёткое раскрытие и клавиатурная доступность |
| **Диаграммы SVG** | Обычная карточка `14px` с тенью | Чертёжная рамка `2px` с деликатной сеткой `16px`, сплошной подписью и исправленной читаемостью подписей в Excel и Гл. 3 |
| **Печать A4** | Базовое скрытие хрома, `break-inside: avoid` на целых секциях | `@page { size: A4; margin: 14mm }`, скрытие лишних кнопок и сетки, чистые разрывы страниц по блокам |
