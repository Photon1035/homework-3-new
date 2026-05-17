// ===== logical.js =====
// Логічні операції та операції порівняння

// --- Змінні різних типів ---
let age = 20; // number
let name = 'Олена'; // string
let isStudent = true; // boolean
let score = 85; // number
let grade = 'B'; // string

console.log('===== Початкові значення =====');
console.log(`age = ${age}, name = "${name}", isStudent = ${isStudent}`);
console.log(`score = ${score}, grade = "${grade}"`);

// --- Операції порівняння ---
console.log('\n===== Операції порівняння =====');
console.log(`age > 18:           ${age > 18}`);
console.log(`age < 18:           ${age < 18}`);
console.log(`age >= 20:          ${age >= 20}`);
console.log(`age <= 19:          ${age <= 19}`);
console.log(`age == "20":        ${age == '20'}    (нестроге, з приведенням типу)`);
console.log(`age === "20":       ${age === '20'}   (строге, без приведення типу)`);
console.log(`age != 21:          ${age != 21}`);
console.log(`age !== "20":       ${age !== '20'}`);
console.log(`name === "Олена":   ${name === 'Олена'}`);
console.log(`grade > "A":        ${grade > 'A'}    (порівняння рядків за алфавітом)`);

// --- Логічні оператори ---
console.log('\n===== Логічні оператори =====');

// Логічне AND (&&) - повертає true, якщо всі операнди true
console.log(`(age >= 18) && isStudent:        ${age >= 18 && isStudent}`);
console.log(`(score > 90) && isStudent:       ${score > 90 && isStudent}`);

// Логічне OR (||) - повертає true, якщо хоча б один операнд true
console.log(`(age < 18) || isStudent:         ${age < 18 || isStudent}`);
console.log(`(score > 90) || (grade === "B"): ${score > 90 || grade === 'B'}`);

// Логічне NOT (!) - інвертує значення
console.log(`!isStudent:                      ${!isStudent}`);
console.log(`!(age > 18):                     ${!(age > 18)}`);
console.log(`!!isStudent (подвійне НЕ):       ${!!isStudent}`);

// --- Складені логічні вирази ---
console.log('\n===== Складені логічні вирази =====');
let canVote = age >= 18;
let hasGoodScore = score >= 80;
let isAdult = age >= 18 && age < 65;

console.log(`canVote (age >= 18):                       ${canVote}`);
console.log(`hasGoodScore (score >= 80):                ${hasGoodScore}`);
console.log(`isAdult (age >= 18 && age < 65):           ${isAdult}`);
console.log(`canVote && hasGoodScore && isStudent:      ${canVote && hasGoodScore && isStudent}`);
console.log(`!isStudent || hasGoodScore:                ${!isStudent || hasGoodScore}`);

// --- Особливості логічних операторів ---
console.log('\n===== Особливості логічних операторів =====');
// && повертає перше falsy або останнє truthy значення
console.log(`"hello" && 42:        ${'hello' && 42}`); // 42
console.log(`0 && "hello":         ${0 && 'hello'}`); // 0
// || повертає перше truthy або останнє falsy значення
console.log(`"" || "default":      ${'' || 'default'}`); // "default"
console.log(`null || 0 || "ok":    ${null || 0 || 'ok'}`); // "ok"

// Порівняння різних типів
console.log('\n===== Порівняння різних типів =====');
console.log(`"5" == 5:    ${'5' == 5}    (нестроге - true, бо приводиться до числа)`);
console.log(`"5" === 5:   ${'5' === 5}   (строге - false, різні типи)`);
console.log(`true == 1:   ${true == 1}   (true, бо true приводиться до 1)`);
console.log(`true === 1:  ${true === 1}  (false, різні типи)`);
console.log(`null == undefined:   ${null == undefined}`);
console.log(`null === undefined:  ${null === undefined}`);
