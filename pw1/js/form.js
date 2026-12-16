// GitHub Pages та Netlify віддають лише статичні файли й не приймають POST-запити.
// Тому після успішної HTML-валідації зупиняємо відправлення і показуємо повідомлення.
document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        form.querySelector(".form-message").textContent = form.dataset.message;
        form.reset();
    });
});
