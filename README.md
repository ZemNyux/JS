# JS Projects 🚀

Учебная коллекция из 29 проектов на JavaScript — от основ DOM до работы с API, промисами и Node.js. Каждый проект находится в отдельной папке `JS1`–`JS29`.

## 📚 Содержание проектов

| Проект | Тема |
|--------|------|
| [JS1](JS1) | Первый скрипт: сетка квадратов, управление с клавиатуры |
| [JS2](JS2) | Случайная цветовая сетка `div`-ов |
| [JS3](JS3) | Класс `Ticket` (билет в кино) |
| [JS4](JS4) | Практика: цветная сетка через `prompt` |
| [JS5](JS5) | DZ4: карточки товаров (функция `createCard`) |
| [JS6](JS6) | DZ6: класс `Product`, рендер 25 товаров |
| [JS7](JS7) | ООП: сущности магазина (`Product`, `Category`, `Cart`, `Order`, `Customer`, `Manufacturer`) |
| [JS8](JS8) | Событие `wheel` (прокрутка колесом) |
| [JS9](JS9) | Мини-приложение «Заметки» (DOM + localStorage) |
| [JS10](JS10) | Счётчик посещений на Cookie |
| [JS11](JS11) | Cookie vs LocalStorage + таймер на сайте |
| [JS12](JS12) | Валидация формы заказа (регулярные выражения) |
| [JS13](JS13) | Форма заказа + корзина в Cookie |
| [JS14](JS14) | JSON → JavaScript-объект (форматирование данных) |
| [JS15](JS15) | Первый промис (бутерброд с котом 🐱) |
| [JS16](JS16) | Цепочка промисов (обработка заказа) |
| [JS17](JS17) | Методы промисов: `all`, `race`, `allSettled`, `any` |
| [JS18](JS18) | Комбинация API на Promise (Harvard Art Museums + Nominatim) |
| [JS19](JS19) | Практика с `fetch` (Advice Slip API) |
| [JS20](JS20) | Случайное фото песика (Dog CEO API) |
| [JS21](JS21) | Комбинация API на `async/await` |
| [JS22](JS22) | Async/Await VS Promises (Open-Meteo) |
| [JS23](JS23) | Последовательные и параллельные запросы (Pixabay) |
| [JS24](JS24) | Поиск стран (REST Countries API) |
| [JS25](JS25) | 50 шуток (JokeAPI + fetch) |
| [JS26](JS26) | Получение файлов разных типов и POST-запрос (Fetch API) |
| [JS27](JS27) | Отправка формы через fetch + валидация (Petstore) |
| [JS28](JS28) | Цитаты через Axios (API Ninjas) |
| [JS29](JS29) | Галерея котиков с историей назад/вперёд (The Cat API) |

## 🖥 Node.js сервер

В папке [node-server](node-server) — пример сервера на Express + Multer для сохранения, загрузки и чтения файлов.

```bash
cd node-server
npm install
npm start   # http://localhost:3000
```

## 🔥 Firebase

Файл [firebase.js](firebase.js) — заготовка конфигурации Firebase (Realtime Database).

> ⚠️ **Безопасность:** веб-ключи Firebase публичны по дизайну, но доступ к данным контролируется **Rules**. Обязательно настройте `database.rules.json` (например, `"read": "auth != null"`), иначе любой сможет читать/писать в вашу базу.

## 📁 Структура проекта

Каждая папка `JSN` содержит:
- `index.html` — разметка страницы
- `css/style.css` — стили (HTML5 Boilerplate)
- `js/app.js` — логика (вынесена из inline-скриптов)
- `package.json`, `webpack.*.js` — сборка (для проектов с webpack)

## 🛠 Как запустить проект

Статические страницы открываются напрямую в браузере (двойной клик по `index.html`). Для проектов с webpack:

```bash
cd JSN
npm install
npm run build   # или npm start для dev-сервера
```

## 🔗 Полезные ресурсы

Список обучающих групп, шаблонов и сайтов для вдохновения — в [resources/](resources).
