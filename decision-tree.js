
let age = 20;
let hasLicense = true;
let experience = 2; 


console.log(`Вік: ${age}, Наявність прав: ${hasLicense}, Стаж: ${experience} р.`);

//  Проста конструкція if 
console.log("Перевірка повноліття ");
if (age >= 18) {
    console.log("Користувач повнолітній.");
}

if (hasLicense) {
    console.log("Користувач має водійські права.");
}

//Конструкція if-else 
console.log("Дозвіл на керування ");
if (age >= 18 && hasLicense) {
    console.log("Дозволено керувати автомобілем.");
} else {
    console.log("Заборонено керувати автомобілем.");
}

// Конструкція if-else if-else 
console.log("Визначення категорії водія ");
if (!hasLicense) {
    console.log("Категорія: Без прав - керування заборонено.");
} else if (age < 18) {
    console.log("Категорія: Неповнолітній - керування заборонено.");
} else if (experience < 1) {
    console.log("Категорія: Учень - тільки з інструктором.");
} else if (experience >= 1 && experience < 3) {
    console.log("Категорія: Початківець - обмежена швидкість.");
} else if (experience >= 3 && experience < 10) {
    console.log("Категорія: Досвідчений водій.");
} else {
    console.log("Категорія: Професіонал.");
}




