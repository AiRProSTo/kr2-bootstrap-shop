
// Находим все фильтры категорий
const filters = document.querySelectorAll(
  "#catalogFilters input[type='checkbox']"
);

// Находим все карточки товаров
const products = document.querySelectorAll(".product-item");

// Функция фильтрации товаров
function filterProducts() {

  // Создаём массив выбранных категорий
  const activeCategories = [];

  filters.forEach((filter) => {

    if (filter.checked) {
      activeCategories.push(filter.value);
    }

  });

  // Проверяем каждую карточку
  products.forEach((product) => {

    const category = product.dataset.category;

    // Определяем, нужно ли показывать товар
    const shouldShow =
      activeCategories.length === 0 ||
      activeCategories.includes(category);

    // Показываем или скрываем карточку
    product.classList.toggle("d-none", !shouldShow);

  });

}

// Добавляем обработчик изменения фильтров
filters.forEach((filter) => {

  filter.addEventListener("change", filterProducts);

});
