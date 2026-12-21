
const checkoutForm = document.querySelector("#checkout-form");
const productSelect = document.querySelector("#product-select");
const successMessage = document.querySelector("#success-message");

// Проверяем наличие элементов формы
if (checkoutForm && productSelect && successMessage) {

  const params = new URLSearchParams(window.location.search);
  const product = params.get("product");

  // Список доступных товаров
  const availableProducts = [
    "akko-3098n",
    "dm4-evo",
    "buds-fe"
  ];

  // Автоматический выбор товара из URL
  if (availableProducts.includes(product)) {
    productSelect.value = product;
  }

  // Обработка отправки формы
  checkoutForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!checkoutForm.checkValidity()) {
      event.stopPropagation();
      checkoutForm.classList.add("was-validated");
      return;
    }

    // Очищаем форму
    checkoutForm.reset();

    // Убираем подсветку ошибок
    checkoutForm.classList.remove("was-validated");

    // Показываем сообщение об успехе
    successMessage.hidden = false;

    successMessage.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

  });

  // Ручной сброс формы
  checkoutForm.addEventListener("reset", () => {

    checkoutForm.classList.remove("was-validated");
    successMessage.hidden = true;

  });

}
