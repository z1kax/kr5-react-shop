# KeyStore - SPA интернет-магазин клавиатур

Контрольная работа №5.
Тема: «Компонентная frontend-разработка на React или Vue с подготовкой проекта к подключению backend API».

## Описание проекта

KeyStore - одностраничное приложение интернет-магазина клавиатур на React и Vite. Проект продолжает предметную область предыдущих контрольных работ: те же товары, категории и описания, что в HTML/CSS-версиях (КР №1-№3) и JavaScript-версии (КР №4), но в компонентной архитектуре SPA с маршрутизацией, состоянием, формами и mock API-слоем.

Опубликованная версия: https://z1kax.github.io/kr5-react-shop/

## Стек технологий

- React 19, JSX, хуки `useState`, `useEffect`, `useMemo`, `useCallback`, `useRef`, контекст;
- Vite как сборщик и dev-сервер;
- React Router: `BrowserRouter`, `Routes`, `Route`, `Link`, `NavLink`, `useParams`;
- Material UI: тема, палитра, `Grid`, `Card`, `TextField`, `Select`, `Alert`, `Skeleton`, `Badge`;
- JavaScript ES2020+, `fetch`, `AbortController`, `localStorage`, `JSON`;
- ESLint, Git и GitHub, деплой на GitHub Pages.

## Структура проекта

```text
kr5-react-shop/
├── public/
│   ├── images/
│   └── products.json
├── src/
│   ├── api/
│   │   └── productsApi.js
│   ├── components/
│   │   ├── CatalogControls.jsx
│   │   ├── FormField.jsx
│   │   ├── Header.jsx
│   │   ├── ProductCard.jsx
│   │   └── ProductList.jsx
│   ├── context/
│   │   ├── CartContext.js
│   │   ├── CartProvider.jsx
│   │   ├── ThemeContext.js
│   │   └── ThemeProvider.jsx
│   ├── pages/
│   │   ├── CartPage.jsx
│   │   ├── CatalogPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── OrderPage.jsx
│   │   └── ProductPage.jsx
│   ├── utils/
│   │   ├── assetUrl.js
│   │   ├── cartUtils.js
│   │   ├── formValidation.js
│   │   └── productUtils.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── README.md
└── package.json
```

## Маршруты

| Путь | Страница | Содержимое |
|---|---|---|
| `/` | HomePage | приветствие и переход в каталог |
| `/catalog` | CatalogPage | поиск, фильтр, сортировка, список карточек |
| `/catalog/:productId` | ProductPage | карточка товара по параметру маршрута |
| `/cart` | CartPage | позиции, количество, суммы, очистка |
| `/order` | OrderPage | форма заявки с валидацией и имитацией отправки |
| `*` | NotFoundPage | страница 404 |

## Компоненты и их роли

- `Header`: шапка с навигацией `NavLink`, переключателем темы и счётчиком корзины на `Badge`.
- `CatalogControls`: поле поиска и списки категории и сортировки, значения и обработчики приходят через props.
- `ProductList`: сетка карточек через `Grid`, пустое состояние при нулевой выдаче.
- `ProductCard`: карточка товара, кнопка добавления в корзину через контекст.
- `FormField`: универсальное поле формы с ошибкой и `helperText`.
- `CartProvider` и `ThemeProvider`: контексты корзины и темы, изолированы от файлов хуков по требованию fast refresh.

## API и mock-слой

Данные лежат в `public/products.json`. Модуль `src/api/productsApi.js` содержит `requestJson`, `getProducts`, `getProductById` и строит URL через `import.meta.env.BASE_URL`. Компоненты не знают, откуда приходят данные: для перехода на реальный backend достаточно заменить реализацию функций в этом модуле на HTTP-запросы, сигнатуры и состояния `isLoading` и `error` останутся прежними. Запросы отменяются через `AbortController` при размонтировании страницы.

## Состояния и localStorage

| Ключ | Содержимое |
|---|---|
| `kr5-cart` | массив позиций корзины с количеством |
| `kr5-theme` | выбранная тема, `light` или `dark` |
| `kr5-order-draft` | черновик формы заявки |

Чтение и запись обёрнуты в `try/catch` с проверкой типов, повреждённые данные не роняют приложение.

## Реализованный функционал

- каталог из 8 товаров единой структуры с категориями, ценами, рейтингами и наличием;
- поиск по названию, фильтр по категории, четыре режима сортировки;
- страница товара по параметру маршрута `useParams`;
- форма заявки с валидацией имени, e-mail и телефона, ошибки рядом с полями без `alert`;
- имитация отправки формы с задержкой, состоянием кнопки и сбросом после успеха;
- маршрутизация со страницей 404 и SPA-fallback на GitHub Pages;
- состояния загрузки и ошибок при получении данных;
- адаптивная сетка карточек и элементов управления.

## Самостоятельные доработки

- полноценная корзина: добавление, изменение количества, удаление, очистка, счётчик позиций в шапке;
- суммы корзины через `reduce` в `src/utils/cartUtils.js`;
- сохранение корзины, темы и черновика формы в `localStorage`;
- тёмная тема через динамическую палитру MUI с переключателем и сохранением выбора;
- Skeleton-загрузка каталога и страницы товара вместо текстовых заглушек;
- имитация отправки заявки с блокировкой кнопки и спиннером;
- деплой на GitHub Pages с base-путём и fallback через `404.html`;
- структура контекстов и утилит без нарушения правил fast refresh и hooks.

## Ход работы по практическим занятиям

- ПЗ №19: проект через Vite, компоненты `Header`, `ProductCard`, `ProductList`, вывод через `map` с `key`.
- ПЗ №20: состояние каталога через `useState`, поиск, фильтр, сортировка, счётчик добавлений.
- ПЗ №21: controlled-форма, валидация, черновик в `localStorage` через `useEffect`.
- ПЗ №22: React Router, динамический маршрут товара, страница 404.
- ПЗ №23: API-слой, `products.json`, состояния загрузки и ошибок, `AbortController`.
- ПЗ №24: Material UI, тема приложения, перевод интерфейса на компоненты библиотеки.

## Запуск локально

```text
npm install
npm run dev
```

Приложение откроется по адресу `http://localhost:5173/kr5-react-shop/`.

Проверка продакшен-сборки локально:

```text
npm run build
npm run preview
```

## Деплой

Публикация на GitHub Pages одной командой:

```text
npm run deploy
```

Скрипт `predeploy` собирает `dist` и создаёт `404.html` для SPA-fallback, скрипт `deploy` публикует `dist` в ветку `gh-pages`.

## Возможности расширения

- подключение реального backend API без переписывания компонентов;
- избранное и сравнение товаров;
- оформление заказа с выбором способа доставки;
- пагинация или бесконечная прокрутка каталога;
- тесты утилит и компонентов.

## Автор

Разработчик: @z1kax