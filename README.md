# Homework 3 — JavaScript

Проєкт з домашнім завданням №3: змінні, арифметичні та логічні операції,
розгалуження `if`/`else`, конструкція `switch`.

## Структура

- `arifmetics.js` — змінні різних типів та арифметичні операції
- `logical.js` — операції порівняння та логічні оператори
- `decision-tree.js` — `if` та `if-else if-else`
- `switch.js` — конструкція `switch ... case`

## Установка залежностей

```bash
npm install
```

## Запуск файлів

```bash
npm run arifmetics       # запустити arifmetics.js
npm run logical          # запустити logical.js
npm run decision-tree    # запустити decision-tree.js
npm run switch           # запустити switch.js
npm run all              # запустити всі по черзі
```

## Лінтинг та форматування

```bash
npm run lint             # перевірити код ESLint'ом
npm run lint:fix         # виправити автоматично
npm run format           # відформатувати код через Prettier
npm run format:check     # перевірити форматування без змін
```

## Стек

- Node.js (ESM, `"type": "module"`)
- ESLint 9 (flat config)
- Prettier 3
