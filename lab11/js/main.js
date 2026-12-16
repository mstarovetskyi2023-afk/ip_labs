// Функція із завдання 6
function processSet(set, callback) {
    set.forEach(element => {
        callback(element);
    });
}

// ==================== ВАРІАНТ 2 ====================
console.log("=== Варіант 2 ===");

// Завдання 1. Іменована функція: більше з двох чисел
function findMax(a, b) {
    return a > b ? a : b;
}
console.log("findMax(12, 7) =", findMax(12, 7)); // 12

// Завдання 2. Функціональний вираз: різниця a - b
const subtract = function (a, b) {
    return a - b;
};
console.log("subtract(15, 6) =", subtract(15, 6)); // 9

// Завдання 3. Стрілкова функція: квадратний корінь
const sqrt = n => Math.sqrt(n);
console.log("sqrt(81) =", sqrt(81)); // 9

// Завдання 4. Рекурсія: a + a*r + a*r^2 + ... (n членів)
// Сума n членів = a + r * (сума n - 1 членів). Працює і для r = 1,
// де формула a * (1 - r^n) / (1 - r) дала б ділення на нуль.
function geometricProgression(n, a, r) {
    if (n <= 0) return 0; // базовий випадок
    return a + r * geometricProgression(n - 1, a, r);
}
console.log("geometricProgression(4, 3, 2) =", geometricProgression(4, 3, 2)); // 3 + 6 + 12 + 24 = 45

// Завдання 5. Замикання: повернута функція пам'ятає divisor
function createDivider(divisor) {
    return function (number) {
        return number / divisor;
    };
}
const half = createDivider(2);
console.log("half(50) =", half(50)); // 25

// Завдання 6*. Накопичуємо довжину всіх слів множини
let totalLength = 0;
processSet(new Set(["html", "css", "js", "css"]), word => {
    totalLength += word.length;
});
console.log("Загальна довжина слів =", totalLength); // 4 + 3 + 2 = 9
