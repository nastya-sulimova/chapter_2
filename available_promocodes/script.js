// - Промокоды для корзины

//     В форме заказа нужно показать только промокоды, которые пользователь может применить прямо сейчас.
// Верни активные промокоды, у которых минимальная сумма заказа не больше текущей суммы корзины, и подготовь подписи для списка.

//     // Вход:
const promoCodes = [
  { code: "SALE10", active: true, minTotal: 1000, discount: 10 },
  { code: "VIP20", active: true, minTotal: 5000, discount: 20 },
  { code: "OLD5", active: false, minTotal: 0, discount: 5 },
];
const cartTotal = 1500;

//     // Вызов:
//     const result = getAvailablePromoCodes(promoCodes, cartTotal);

//     // Ожидаемый результат:
//     const expected = [
//       { code: "SALE10", label: "SALE10 — 10%" }
//     ];

function getAvailablePromoCodes(promoCodesArr, cartSum) {
  return promoCodesArr
    .filter((promocode) => promocode.active && promocode.minTotal < cartSum)
    .map((item) => ({
      code: item.code,
      label: `${item.code} — ${item.discount}%`,
    }));
}

console.log(getAvailablePromoCodes(promoCodes, cartTotal));
