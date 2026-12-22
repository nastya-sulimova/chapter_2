// - Расчет остатков на складе

//     После списка складских операций нужно получить актуальные остатки по каждому товару.
// Операция `in` увеличивает остаток, а операция `out` уменьшает его.

//     // Вход:
const operations = [
  { productId: 1, type: "in", quantity: 10 },
  { productId: 2, type: "in", quantity: 5 },
  { productId: 1, type: "out", quantity: 3 },
  { productId: 2, type: "out", quantity: 2 },
  { productId: 1, type: "in", quantity: 4 },
];

//     // Вызов:
//     const result = getStockBalance(operations);

//     // Ожидаемый результат:
//     const expected = {
//       1: 11,
//       2: 3
//     };

// function getStockBalance(operationsArr) {
//   const result = {};
//   let product1 = 0;
//   let product2 = 0;
//   for (let operation of operationsArr) {
//     function countStockBalance(product) {
//       if (operation.type === "in") {
//         product += operation.quantity;
//       } else {
//         product -= operation.quantity;
//       }
//       result[operation.productId] = product;
//     }
//     if (operation.productId === 1) {
//       countStockBalance(product1);
//     } else {
//       countStockBalance(product2);
//     }
//   }
//   return result;
// }

// console.log(getStockBalance(operations));

//думала, что получится написать покороче, но пока прям белиберда какая-то

function getStockBalance(operationsArr) {
  const result = {};
  let product1 = 0;
  let product2 = 0;
  for (let operation of operationsArr) {
    if (operation.productId === 1) {
      if (operation.type === "in") {
        product1 += operation.quantity;
      } else {
        product1 -= operation.quantity;
      }
      result[operation.productId] = product1;
    } else {
      if (operation.type === "in") {
        product2 += operation.quantity;
      } else {
        product2 -= operation.quantity;
      }
      result[operation.productId] = product2;
    }
  }
  return result;
}

console.log(getStockBalance(operations));
