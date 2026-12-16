// Практична робота №4. Варіант 2: онлайн-магазин

// ===== Базовий об'єкт зі спільними методами =====
function ShopItem(name) {
    this.name = name;
}

// Методи в прототипі існують в одному екземплярі для всіх нащадків
ShopItem.prototype.getInfo = function () {
    return this.name;
};

ShopItem.prototype.print = function () {
    // getInfo() береться з найближчого прототипу, тому кожен тип виводить свій опис
    console.log(`[${this.constructor.name}] ${this.getInfo()}`);
};

// Робить Child нащадком Parent
function inherit(Child, Parent) {
    Child.prototype = Object.create(Parent.prototype);
    Child.prototype.constructor = Child;
}

// ===== Product: назва, ціна, категорія =====
function Product(name, price, category) {
    if (!Number.isFinite(price) || price < 0) {
        throw new Error(`Некоректна ціна товару "${name}"`);
    }
    ShopItem.call(this, name); // виклик батьківського конструктора
    this.price = price;
    this.category = category;
}
inherit(Product, ShopItem);

Product.prototype.getInfo = function () {
    return `${this.name} (${this.category}) – ${this.price} грн`;
};

// ===== Order: список товарів, загальна сума =====
function Order(number) {
    ShopItem.call(this, `Замовлення №${number}`);
    this.products = [];
    this.total = 0;
}
inherit(Order, ShopItem);

Order.prototype.addProduct = function (product, quantity = 1) {
    if (!(product instanceof Product)) {
        throw new TypeError("До замовлення можна додати лише Product");
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
        throw new RangeError("Кількість має бути цілим числом від 1");
    }
    this.products.push({ product, quantity });
    this.total += product.price * quantity;
    return this; // дозволяє викликати метод ланцюжком
};

Order.prototype.getInfo = function () {
    const list = this.products
        .map(({ product, quantity }) => `${product.name} x${quantity}`)
        .join(", ");
    return `${this.name}: ${list || "порожнє"}. Сума: ${this.total} грн`;
};

// ===== Customer: ім'я, список замовлень =====
function Customer(name) {
    ShopItem.call(this, name);
    this.orders = [];
}
inherit(Customer, ShopItem);

Customer.prototype.addOrder = function (order) {
    if (!(order instanceof Order)) {
        throw new TypeError("Покупцеві можна додати лише Order");
    }
    this.orders.push(order);
    return this;
};

Customer.prototype.showOrders = function () {
    console.log(`Замовлення покупця ${this.name}:`);
    if (this.orders.length === 0) {
        console.log("  замовлень немає");
        return;
    }
    this.orders.forEach((order) => console.log(`  ${order.getInfo()}`));
};

Customer.prototype.getInfo = function () {
    const spent = this.orders.reduce((sum, order) => sum + order.total, 0);
    return `${this.name}, замовлень: ${this.orders.length}, витрачено: ${spent} грн`;
};

// ===== Перевірка роботи =====
console.log("--- Товари ---");
const router = new Product("Роутер", 1800, "Мережі");
const cable = new Product("Патч-корд 2 м", 90, "Мережі");
const mouse = new Product("Мишка", 650, "Периферія");
[router, cable, mouse].forEach((product) => product.print());

console.log("--- Замовлення ---");
const order1 = new Order(1).addProduct(router).addProduct(cable, 3); // 1800 + 270 = 2070
const order2 = new Order(2).addProduct(mouse);                       // 650
order1.print();
order2.print();

console.log("--- Покупці ---");
const olena = new Customer("Олена").addOrder(order1).addOrder(order2);
const taras = new Customer("Тарас");
olena.showOrders();
taras.showOrders();
olena.print(); // витрачено 2070 + 650 = 2720

console.log("--- Прототипи ---");
console.log(olena instanceof Customer, olena instanceof ShopItem);               // true true
console.log(Object.getPrototypeOf(Order.prototype) === ShopItem.prototype);      // true
console.log(olena.print === router.print);                                       // true: метод спільний
console.log(Object.hasOwn(olena, "name"), Object.hasOwn(olena, "print"));        // true false

console.log("--- Помилка ---");
try {
    order1.addProduct("Клавіатура");
} catch (error) {
    console.log(`${error.name}: ${error.message}`);
}
