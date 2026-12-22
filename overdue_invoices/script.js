// - Пользователи с просроченными счетами

//     В админке биллинга нужно быстро найти клиентов, у которых есть хотя бы один просроченный счет.
// Верни массив пользователей с `id`, `name` и количеством просроченных счетов.

//     // Вход:
const users = [
  {
    id: 1,
    name: "Anna",
    invoices: [
      { id: 101, paid: true, overdue: false },
      { id: 102, paid: false, overdue: true },
    ],
  },
  {
    id: 2,
    name: "Pavel",
    invoices: [{ id: 201, paid: false, overdue: false }],
  },
  {
    id: 3,
    name: "Maria",
    invoices: [
      { id: 301, paid: false, overdue: true },
      { id: 302, paid: false, overdue: true },
    ],
  },
];

//     // Вызов:
//     const result = getUsersWithOverdueInvoices(users);

//     // Ожидаемый результат:
//     const expected = [
//       { id: 1, name: "Anna", overdueCount: 1 },
//       { id: 3, name: "Maria", overdueCount: 2 }
//     ];

function getUsersWithOverdueInvoices(arr) {
  function overdueCounter(arr) {
    let counter = 0;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i].overdue) counter++;
    }
    return counter;
  }
  return (
    arr
      // .filter((item) => item.invoices.some((item) => item.overdue))
      .map((item) => ({
        id: item.id,
        name: item.name,
        overdueCount: overdueCounter(item.invoices),
      }))
      .filter((userWithOverdueCount) => userWithOverdueCount.overdueCount > 0)
  );
}

console.log(getUsersWithOverdueInvoices(users));
