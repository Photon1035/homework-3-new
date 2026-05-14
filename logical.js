
let age = 20;             
let name = "Олена";      
let isStudent = true;   
let score = 85;           
let grade = "B";          


console.log(`age = ${age}, name = "${name}", isStudent = ${isStudent}`);
console.log(`score = ${score}, grade = "${grade}"`);



console.log(`age > 18:           ${age > 18}`);
console.log(`age < 18:           ${age < 18}`);
console.log(`age >= 20:          ${age >= 20}`);
console.log(`age <= 19:          ${age <= 19}`);
console.log(`age == "20":        ${age == "20"}    (нестроге, з приведенням типу)`);
console.log(`age === "20":       ${age === "20"}   (строге, без приведення типу)`);
console.log(`age != 21:          ${age != 21}`);
console.log(`age !== "20":       ${age !== "20"}`);
console.log(`name === "Олена":   ${name === "Олена"}`);
console.log(`grade > "A":        ${grade > "A"}    (порівняння рядків за алфавітом)`);

// Логічне AND (&&) 
console.log(`(age >= 18) && isStudent:        ${(age >= 18) && isStudent}`);
console.log(`(score > 90) && isStudent:       ${(score > 90) && isStudent}`);

// Логічне OR (||)
console.log(`(age < 18) || isStudent:         ${(age < 18) || isStudent}`);
console.log(`(score > 90) || (grade === "B"): ${(score > 90) || (grade === "B")}`);

// Логічне NOT (!) 
console.log(`!isStudent:                      ${!isStudent}`);
console.log(`!(age > 18):                     ${!(age > 18)}`);
console.log(`!!isStudent (подвійне НЕ):       ${!!isStudent}`);


let canVote = age >= 18;
let hasGoodScore = score >= 80;
let isAdult = age >= 18 && age < 65;

console.log(`canVote (age >= 18):                       ${canVote}`);
console.log(`hasGoodScore (score >= 80):                ${hasGoodScore}`);
console.log(`isAdult (age >= 18 && age < 65):           ${isAdult}`);
console.log(`canVote && hasGoodScore && isStudent:      ${canVote && hasGoodScore && isStudent}`);
console.log(`!isStudent || hasGoodScore:                ${!isStudent || hasGoodScore}`);

console.log(`"hello" && 42:        ${"hello" && 42}`);   // 42
console.log(`0 && "hello":         ${0 && "hello"}`);    // 0

console.log(`"" || "default":      ${"" || "default"}`); // "default"
console.log(`null || 0 || "ok":    ${null || 0 || "ok"}`); // "ok"


