// Сервера немає, тому показуємо повідомлення прямо на сторінці
document.getElementById("subscribe-button").addEventListener("click", () => {
    document.getElementById("subscribe-message").textContent = "Done! The first puzzle arrives tomorrow.";
});

document.getElementById("contact-form").addEventListener("submit", (event) => {
    event.preventDefault();
    event.target.reset();
    document.getElementById("contact-message").textContent = "Thank you! Your message has been checked.";
});
