
const products = {
  "akko-3098n": {
    title: "Механическая клавиатура Akko 3098N",
    image: "images/akko-3098n.jpg",
    price: "8 100 ₽",
    badge: "Хит продаж",

    description: "Беспроводная механическая клавиатура с RGB-подсветкой и функцией горячей замены переключателей.",

    extraDescription: "Компактная механическая клавиатура с настраиваемой RGB-подсветкой. Подходит для повседневной работы и игровых задач.",

    specifications: [
      ["Модель", "Akko 3098N"],
      ["Тип", "Механическая клавиатура"],
      ["Подключение", "Беспроводное"],
      ["Подсветка", "RGB"],
      ["Раскладка", "1800"]
    ]
  },

  "dm4-evo": {
    title: "Мышь Dream Machines DM4 Evo",
    image: "images/dream-machines-dm4-evo.jpg",
    price: "2 799 ₽",
    badge: "Игровой аксессуар",

    description: "Проводная игровая мышь с оптическим сенсором PixArt PMW3389 и RGB-подсветкой.",

    extraDescription: "Игровая мышь с семью кнопками, оптическим сенсором PixArt PMW3389 и регулируемой чувствительностью до 16000 DPI.",

    specifications: [
      ["Модель", "Dream Machines DM4 Evo"],
      ["Тип", "Игровая мышь"],
      ["Подключение", "USB"],
      ["Сенсор", "PixArt PMW3389"],
      ["Чувствительность", "До 16000 DPI"]
    ]
  },

  "buds-fe": {
    title: "Наушники Samsung Galaxy Buds FE",
    image: "images/samsung-buds-fe.jpg",
    price: "5 999 ₽",
    badge: "Популярный товар",

    description: "Беспроводные наушники с активным шумоподавлением, Bluetooth и сенсорным управлением.",

    extraDescription: "Наушники оснащены активным шумоподавлением, тремя микрофонами в каждом наушнике и режимом прозрачности.",

    specifications: [
      ["Модель", "Samsung Galaxy Buds FE"],
      ["Тип", "Беспроводные TWS"],
      ["Подключение", "Bluetooth"],
      ["Шумоподавление", "Активное"],
      ["Автономность", "До 8,5 часов"]
    ]
  }
};

// Получаем идентификатор товара из адресной строки
const params = new URLSearchParams(window.location.search);
const productId = params.get("product") || "akko-3098n";

// Находим нужный товар
const product = products[productId];

// Проверяем наличие товара
if (!product) {
  window.location.replace("catalog.html");
} else {

  // Меняем заголовок вкладки
  document.title = product.title + " — ShopProject";

  document.querySelector("#product-badge").textContent =
  product.badge;

  document.querySelector("#product-breadcrumb").textContent =
  product.title;

  // Меняем название товара
  document.querySelector("#product-title").textContent =
    product.title;

  // Меняем основное описание
  document.querySelector("#product-description").textContent =
    product.description;

  // Меняем дополнительное описание
  document.querySelector("#product-extra-description").textContent =
    product.extraDescription;

  // Меняем цену
  document.querySelector("#product-price").textContent =
    product.price;

  // Меняем фотографию
  const image = document.querySelector("#product-image");
  image.src = product.image;
  image.alt = product.title;

  // Передаём выбранный товар в форму заказа
  document.querySelector("#product-order").href =
    "order.html?product=" + productId;

  document.querySelector("#modal-order-link").href =
    "order.html?product=" + productId;

  // Формируем таблицу характеристик
  const specifications =
    document.querySelector("#product-specifications");

  specifications.replaceChildren();

  product.specifications.forEach(([name, value]) => {
    const row = document.createElement("tr");

    const heading = document.createElement("th");
    heading.scope = "row";
    heading.textContent = name;

    const cell = document.createElement("td");
    cell.textContent = value;

    row.append(heading, cell);
    specifications.append(row);
  });
}
