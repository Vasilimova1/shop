const cards = document.querySelectorAll(".product-card");
const favoritesCount = document.querySelector("#favorites-count");
const favoritesOnly = document.querySelector("#favorites-only");
const favoritesEmpty = document.querySelector("#favorites-empty");

function updateCatalog() {
    // 1. Считаем избранные карточки и обновляем счётчик
    const count = document.querySelectorAll(".product-card.is-favorite").length;
    favoritesCount.textContent = count;

    // 2. Проверяем состояние флажка «Только избранное»
    const onlyFavorites = favoritesOnly.checked;

    // 3. Показываем или скрываем каждую карточку
    cards.forEach((card) => {
        const isFavorite = card.classList.contains("is-favorite");
        card.hidden = onlyFavorites && !isFavorite;
    });

    // 4. Показываем сообщение, если включён фильтр и избранных 0
    favoritesEmpty.hidden = !(onlyFavorites && count === 0);
}

// Назначаем обработчики клика на кнопки сердечек в каждой карточке
cards.forEach((card) => {
    const button = card.querySelector(".favorite-button");

    button.addEventListener("click", () => {
        const isFavorite = card.classList.toggle("is-favorite");

        if (isFavorite) {
            button.textContent = "♥";
        } else {
            button.textContent = "♡";
        }

        button.setAttribute("aria-pressed", String(isFavorite));
        updateCatalog();
    });
});

// Обработчик изменения флажка фильтра и первичный запуск
favoritesOnly.addEventListener("change", updateCatalog);
updateCatalog();
