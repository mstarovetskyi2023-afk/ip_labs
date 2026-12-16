// ===== Допоміжні функції =====

// Питає число, доки користувач не введе коректне. "Скасувати" повертає null.
function askNumber(message) {
    while (true) {
        const input = prompt(message);
        if (input === null) return null;

        const number = Number(input.replace(",", "."));
        if (input.trim() !== "" && Number.isFinite(number)) return number;

        alert("Введіть число.");
    }
}

// Питає ціле число в межах від 1 до max
function askCount(message, max) {
    while (true) {
        const number = askNumber(`${message} (від 1 до ${max}):`);
        if (number === null) return null;
        if (Number.isInteger(number) && number >= 1 && number <= max) return number;

        alert(`Потрібне ціле число від 1 до ${max}.`);
    }
}

// Прив'язує функцію до кнопки, якщо така кнопка є на сторінці
function onClick(id, handler) {
    const button = document.getElementById(id);
    if (button) button.addEventListener("click", handler);
}

// ==================== ВАРІАНТ 2 ====================

// Завдання 1. Матриця n*n, де 1 та 0 чергуються, як клітинки шахівниці
function printMatrix() {
    const n = askCount("Розмір матриці n", 30);
    if (n === null) return;

    let result = "";
    for (let row = 0; row < n; row++) {
        let line = "";
        for (let col = 0; col < n; col++) {
            line += (row + col) % 2 === 0 ? "1 " : "0 ";
        }
        result += line.trimEnd() + "\n";
    }
    console.log(result);
}

// Завдання 2. Сума ряду a + a*r + a*r^2 + ... + a*r^(n-1)
function printGeometricSum() {
    const a = askNumber("Перший елемент a:");
    if (a === null) return;
    const r = askNumber("Співвідношення r:");
    if (r === null) return;
    const n = askCount("Кількість членів n", 100);
    if (n === null) return;

    const terms = [];
    let term = a;
    let sum = 0;
    let i = 0;
    while (i < n) {
        terms.push(term);
        sum += term;
        term *= r;
        i++;
    }
    console.log(`S = ${terms.join(" + ")} = ${sum}`);
}

// Завдання 3. Калькулятор, що працює до введення "end"
function runCalculator() {
    while (true) {
        const operation = prompt('Операція (+, -, *, /, %) або "end" для виходу:');
        if (operation === null || operation.trim() === "end") break;

        const sign = operation.trim();
        if (!["+", "-", "*", "/", "%"].includes(sign)) {
            alert("Невідома операція.");
            continue;
        }

        const x = askNumber("Перше число:");
        if (x === null) break;
        const y = askNumber("Друге число:");
        if (y === null) break;

        let result;
        switch (sign) {
            case "+":
                result = x + y;
                break;
            case "-":
                result = x - y;
                break;
            case "*":
                result = x * y;
                break;
            case "/":
                result = y === 0 ? "ділення на нуль неможливе" : x / y;
                break;
            case "%":
                result = y === 0 ? "ділення на нуль неможливе" : x % y;
                break;
        }

        alert(`${x} ${sign} ${y} = ${result}`);
        console.log(`${x} ${sign} ${y} = ${result}`);
    }
    console.log("Калькулятор завершив роботу.");
}

// ===== Кнопки =====
onClick("matrix", printMatrix);
onClick("geometric", printGeometricSum);
onClick("calculator", runCalculator);
