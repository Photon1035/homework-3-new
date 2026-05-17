
let a = 25;
let b = 4;

console.log('===== Арифметичні операції над числами =====');
console.log(`a = ${a}, b = ${b}`);
console.log(`Сума (a + b):           ${a + b}`);
console.log(`Різниця (a - b):        ${a - b}`);
console.log(`Добуток (a * b):        ${a * b}`);
console.log(`Ділення (a / b):        ${a / b}`);
console.log(`Остача від ділення (%): ${a % b}`);
console.log(`Піднесення до степеня:  ${a ** b}`);

// --- Змінні типу string ---
let firstName = 'Іван';
let lastName = 'Петренко';

console.log('\n===== Операції над рядками =====');
console.log(`firstName = "${firstName}", lastName = "${lastName}"`);
console.log(`Конкатенація:           ${firstName + ' ' + lastName}`);
console.log(`Повторення (repeat):    ${firstName.repeat(3)}`);
console.log(`Довжина імені:          ${firstName.length} символів`);

// --- Змінні типу boolean ---
let isActive = true;
let isAdmin = false;

console.log('\n===== Операції над булевими значеннями (як числами) =====');
console.log(`isActive = ${isActive}, isAdmin = ${isAdmin}`);
console.log(`isActive + isAdmin = ${isActive + isAdmin}`); // true=1, false=0 -> 1
console.log(`isActive * 10 + isAdmin * 5 = ${isActive * 10 + isAdmin * 5}`);

// --- Операції над змінними РІЗНИХ типів ---
console.log('\n===== Операції над змінними різних типів =====');

// number + string -> string (конкатенація)
let age = 20;
let label = 'років';
console.log(`number + string: "${age + ' ' + label}"`);

// string + number -> string
let text = 'Результат: ';
let value = 100;
console.log(`string + number: "${text + value}"`);

// number * string (числовий рядок) -> number
let price = '150';
let quantity = 3;
console.log(`"150" * 3 = ${price * quantity} (тип: ${typeof (price * quantity)})`);

// boolean + number -> number
let count = 10;
console.log(`true + ${count} = ${true + count}`);

// string - number (приведення типів)
let numStr = '50';
let num = 8;
console.log(`"50" - 8 = ${numStr - num} (тип: ${typeof (numStr - num)})`);

// Оператори інкременту/декременту
let counter = 5;
console.log(`\nПочаткове значення counter: ${counter}`);
counter++;
console.log(`Після counter++: ${counter}`);
counter--;
counter--;
console.log(`Після двох counter--: ${counter}`);

// Складені оператори присвоєння
let total = 100;
total += 50;
console.log(`\ntotal += 50 -> ${total}`);
total -= 20;
console.log(`total -= 20 -> ${total}`);
total *= 2;
console.log(`total *= 2 -> ${total}`);
total /= 4;
console.log(`total /= 4 -> ${total}`);
