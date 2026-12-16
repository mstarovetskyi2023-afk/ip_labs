// ===== Завдання 1. Hoisting =====
console.log("--- Завдання 1 ---");

console.log(a); // undefined: оголошення var піднято, але значення ще не присвоєно
var a = 10;

// Помилку перехоплюємо через try...catch, інакше скрипт зупиниться на цьому рядку
try {
    console.log(b); // ReferenceError: let існує, але недоступна до ініціалізації (TDZ)
    let b = 20;
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}

try {
    console.log(c); // ReferenceError: const поводиться так само, як let
    const c = 30;
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}

// ===== Завдання 2. Область видимості =====
console.log("--- Завдання 2 ---");

function testScope() {
    if (true) {
        var x = 5;
        let y = 10;
        const z = 15;
    }

    console.log(x); // 5: var видима в усій функції

    try {
        console.log(y); // ReferenceError: let живе лише в блоці if
    } catch (error) {
        console.log(`${error.name}: ${error.message}`);
    }

    try {
        console.log(z); // ReferenceError: const теж має блокову видимість
    } catch (error) {
        console.log(`${error.name}: ${error.message}`);
    }
}

testScope();

// ===== Завдання 3. Приведення типів =====
console.log("--- Завдання 3 ---");

console.log(5 + "5");       // "55": якщо один операнд рядок, + склеює рядки
console.log("5" - 2);       // 3: мінус працює лише з числами, "5" стає 5
console.log(true + false);  // 1: true -> 1, false -> 0
console.log(null + 1);      // 1: null -> 0
console.log(undefined + 1); // NaN: undefined не перетворюється на число
console.log(0 == false);    // true: == приводить false до 0
console.log(0 === false);   // false: === порівнює ще й типи (number і boolean)

// ===== Завдання 4. Об'єкти та const =====
console.log("--- Завдання 4 ---");

const person = {
    name: "John",
    age: 30
};

// const забороняє присвоїти змінній інше значення, але вміст об'єкта змінювати можна
person.age = 31;
person.city = "New York";
console.log({ ...person }); // { name: "John", age: 31, city: "New York" }

try {
    person = { name: "Alice", age: 25 }; // не спрацює: TypeError
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}

Object.freeze(person);
person.age = 99;       // ігнорується (у strict mode була б помилка TypeError)
delete person.city;    // теж ігнорується
console.log(person);   // { name: "John", age: 31, city: "New York" }
console.log(Object.isFrozen(person)); // true

// ===== Завдання 5. Функція checkType =====
console.log("--- Завдання 5 ---");

function checkType(value) {
    return typeof value;
}

console.log(checkType(10));        // "number"
console.log(checkType("Hello"));   // "string"
console.log(checkType(null));      // "object": історична особливість typeof
console.log(checkType(undefined)); // "undefined"
console.log(checkType(true));      // "boolean"
console.log(checkType(10n));       // "bigint"
