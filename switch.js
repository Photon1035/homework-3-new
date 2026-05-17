// ===== switch.js =====
// Конструкція switch ... case

// --- Приклад 1: Назва дня тижня ---
console.log('===== Приклад 1: День тижня =====');
let dayNumber = 3;
let dayName;

switch (dayNumber) {
  case 1:
    dayName = 'Понеділок';
    break;
  case 2:
    dayName = 'Вівторок';
    break;
  case 3:
    dayName = 'Середа';
    break;
  case 4:
    dayName = 'Четвер';
    break;
  case 5:
    dayName = "П'ятниця";
    break;
  case 6:
    dayName = 'Субота';
    break;
  case 7:
    dayName = 'Неділя';
    break;
  default:
    dayName = 'Невідомий день';
}
console.log(`День №${dayNumber} - це ${dayName}`);

// --- Приклад 2: Робочий чи вихідний день (об'єднання case) ---
console.log('\n===== Приклад 2: Робочий чи вихідний =====');
let day = 6;

switch (day) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5:
    console.log(`День №${day}: робочий день 💼`);
    break;
  case 6:
  case 7:
    console.log(`День №${day}: вихідний день 🎉`);
    break;
  default:
    console.log('Некоректний номер дня');
}

// --- Приклад 3: Меню калькулятора ---
console.log('\n===== Приклад 3: Простий калькулятор =====');
let num1 = 20;
let num2 = 5;
let operation = '*';
let result;

switch (operation) {
  case '+':
    result = num1 + num2;
    break;
  case '-':
    result = num1 - num2;
    break;
  case '*':
    result = num1 * num2;
    break;
  case '/':
    if (num2 !== 0) {
      result = num1 / num2;
    } else {
      result = 'Помилка: ділення на нуль';
    }
    break;
  case '%':
    result = num1 % num2;
    break;
  default:
    result = 'Невідома операція';
}
console.log(`${num1} ${operation} ${num2} = ${result}`);

// --- Приклад 4: Категорія товару за кодом ---
console.log('\n===== Приклад 4: Категорія товару =====');
let productCode = 'B';

switch (productCode) {
  case 'A':
    console.log('Категорія А: Електроніка');
    break;
  case 'B':
    console.log('Категорія B: Одяг');
    break;
  case 'C':
    console.log('Категорія C: Продукти харчування');
    break;
  case 'D':
    console.log('Категорія D: Книги');
    break;
  default:
    console.log('Категорія невідома');
}

// --- Приклад 5: Світлофор ---
console.log('\n===== Приклад 5: Світлофор =====');
let trafficLight = 'yellow';

switch (trafficLight) {
  case 'red':
    console.log('🔴 Червоне світло - СТІЙ!');
    break;
  case 'yellow':
    console.log('🟡 Жовте світло - ПРИГОТУЙСЯ!');
    break;
  case 'green':
    console.log('🟢 Зелене світло - ЇДЬ!');
    break;
  default:
    console.log('Світлофор не працює');
}

// --- Приклад 6: Оцінка літерою (з використанням значення-виразу) ---
console.log('\n===== Приклад 6: Оцінка за балами =====');
let score = 78;

switch (true) {
  case score >= 90:
    console.log(`Бал ${score} -> Оцінка A`);
    break;
  case score >= 80:
    console.log(`Бал ${score} -> Оцінка B`);
    break;
  case score >= 70:
    console.log(`Бал ${score} -> Оцінка C`);
    break;
  case score >= 60:
    console.log(`Бал ${score} -> Оцінка D`);
    break;
  case score >= 50:
    console.log(`Бал ${score} -> Оцінка E`);
    break;
  default:
    console.log(`Бал ${score} -> Оцінка F (незадовільно)`);
}
