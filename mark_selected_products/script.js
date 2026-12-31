// - Обновление выбранных товаров

//     После массового действия в интерфейсе нужно обновить только выбранные элементы списка.
// Верни новый массив товаров: для выбранных `id` установи `selected: true`, остальные товары оставь с `selected: false`.

//     // Вход:
const products = [
  { id: 1, title: "Phone" },
  { id: 2, title: "Laptop" },
  { id: 3, title: "Tablet" },
];
const selectedIds = [1, 3];

//     // Вызов:
//     const result = markSelectedProducts(products, selectedIds);

//     // Ожидаемый результат:
//     const expected = [
//       { id: 1, title: "Phone", selected: true },
//       { id: 2, title: "Laptop", selected: false },
//       { id: 3, title: "Tablet", selected: true }
//     ];

function markSelectedProducts(productsArr, selectedIdsArr) {
  return productsArr.map((item) => ({
    ...item,
    selected: selectedIdsArr.some((el) => el === item.id),
  }));
}

console.log(markSelectedProducts(products, selectedIds));
