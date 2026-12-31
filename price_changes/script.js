// - История изменения цены

//     Для карточки товара нужно показать, как менялась цена относительно предыдущего значения.
// Верни новый массив, где у каждой записи есть `date`, `price` и `diff`; для первой записи `diff` должен быть `0`.

//     // Вход:
const priceHistory = [
  { date: "2026-01-01", price: 1000 },
  { date: "2026-02-01", price: 1200 },
  { date: "2026-03-01", price: 1100 },
  { date: "2026-04-01", price: 1500 },
];

//     // Вызов:
//     const result = getPriceChanges(priceHistory);

//     // Ожидаемый результат:
//     const expected = [
//       { date: "2026-01-01", price: 1000, diff: 0 },
//       { date: "2026-02-01", price: 1200, diff: 200 },
//       { date: "2026-03-01", price: 1100, diff: -100 },
//       { date: "2026-04-01", price: 1500, diff: 400 }
//     ];

function getPriceChanges(priceHistoryArr) {
  let prices = [];
  for (let price of priceHistoryArr) {
    prices.push(price.price);
  }

  function forDiff(prices) {
    let pricesWithDiff = [];
    pricesWithDiff.push(0);
    for (let i = 1; i < prices.length; i++) {
      pricesWithDiff.push(prices[i] - prices[i - 1]);
    }
    return pricesWithDiff;
  }

  return priceHistoryArr.map((priceChange) => {
    return {
      ...priceChange,
      diff: forDiff(prices)[priceHistoryArr.indexOf(priceChange)],
    };
  });
}

console.log(getPriceChanges(priceHistory));
