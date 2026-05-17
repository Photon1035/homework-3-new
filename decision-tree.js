// ===== decision-tree.js =====
// Розгалужені конструкції if та if-else if-else

// --- Початкові дані ---
let age = 20;
let hasLicense = true;
let experience = 2; // років за кермом

console.log('===== Вхідні дані =====');
console.log(`Вік: ${age}, Наявність прав: ${hasLicense}, Стаж: ${experience} р.`);

// --- Проста конструкція if ---
console.log('\n===== Перевірка повноліття (if) =====');
if (age >= 18) {
  console.log('Користувач повнолітній.');
}

if (hasLicense) {
  console.log('Користувач має водійські права.');
}

// --- Конструкція if-else ---
console.log('\n===== Дозвіл на керування (if-else) =====');
if (age >= 18 && hasLicense) {
  console.log('Дозволено керувати автомобілем.');
} else {
  console.log('Заборонено керувати автомобілем.');
}

// --- Конструкція if-else if-else (визначення категорії водія) ---
console.log('\n===== Визначення категорії водія (if-else if-else) =====');
if (!hasLicense) {
  console.log('Категорія: Без прав - керування заборонено.');
} else if (age < 18) {
  console.log('Категорія: Неповнолітній - керування заборонено.');
} else if (experience < 1) {
  console.log('Категорія: Учень - тільки з інструктором.');
} else if (experience >= 1 && experience < 3) {
  console.log('Категорія: Початківець - обмежена швидкість.');
} else if (experience >= 3 && experience < 10) {
  console.log('Категорія: Досвідчений водій.');
} else {
  console.log('Категорія: Професіонал.');
}

// --- Оцінювання за балами ---
console.log('\n===== Оцінювання за 100-бальною шкалою =====');
let score = 87;
console.log(`Бал студента: ${score}`);

let grade;
if (score >= 90 && score <= 100) {
  grade = 'A (відмінно)';
} else if (score >= 80 && score < 90) {
  grade = 'B (дуже добре)';
} else if (score >= 70 && score < 80) {
  grade = 'C (добре)';
} else if (score >= 60 && score < 70) {
  grade = 'D (задовільно)';
} else if (score >= 50 && score < 60) {
  grade = 'E (достатньо)';
} else if (score >= 0 && score < 50) {
  grade = 'F (незадовільно)';
} else {
  grade = 'Помилка: некоректний бал';
}
console.log(`Оцінка: ${grade}`);

// --- Визначення пори року за номером місяця ---
console.log('\n===== Визначення пори року =====');
let month = 5;
let season;

if (month === 12 || month === 1 || month === 2) {
  season = 'Зима ❄️';
} else if (month >= 3 && month <= 5) {
  season = 'Весна 🌷';
} else if (month >= 6 && month <= 8) {
  season = 'Літо ☀️';
} else if (month >= 9 && month <= 11) {
  season = 'Осінь 🍂';
} else {
  season = 'Невідомий місяць';
}
console.log(`Місяць №${month} - це ${season}`);

// --- Визначення знижки за сумою покупки та статусом клієнта ---
console.log('\n===== Розрахунок знижки =====');
let purchaseAmount = 1500;
let isVIP = false;

console.log(`Сума покупки: ${purchaseAmount} грн, VIP-статус: ${isVIP}`);

let discount;
if (isVIP && purchaseAmount >= 1000) {
  discount = 25;
} else if (isVIP) {
  discount = 15;
} else if (purchaseAmount >= 2000) {
  discount = 20;
} else if (purchaseAmount >= 1000) {
  discount = 10;
} else if (purchaseAmount >= 500) {
  discount = 5;
} else {
  discount = 0;
}

let finalAmount = purchaseAmount - (purchaseAmount * discount) / 100;
console.log(`Знижка: ${discount}%`);
console.log(`До сплати: ${finalAmount} грн`);
