// - Статистика посещений по дням

//     События аналитики часто приходят отдельными записями, а графику нужны агрегированные данные.
// Посчитай количество визитов по каждому дню и верни массив объектов в порядке первого появления дат.

//     // Вход:
const visits = [
  { userId: 1, date: "2026-04-20" },
  { userId: 2, date: "2026-04-20" },
  { userId: 1, date: "2026-04-21" },
  { userId: 3, date: "2026-04-22" },
  { userId: 4, date: "2026-04-21" },
];

// const visits = [
//   { userId: 3, date: "2026-04-22" },

//   { userId: 1, date: "2026-04-20" },
//   { userId: 2, date: "2026-04-20" },
//   { userId: 1, date: "2026-04-21" },

//   { userId: 4, date: "2026-04-21" },
// ];

//     // Вызов:
//     const result = getVisitsByDay(visits);

//     // Ожидаемый результат:
//     const expected = [
//       { date: "2026-04-20", visits: 2 },
//       { date: "2026-04-21", visits: 2 },
//       { date: "2026-04-22", visits: 1 }
//     ];

function getVisitsByDay(visitsArr) {
  const unicDates = [];
  unicDates.push(visitsArr[0].date);
  for (let i = 1; i < visitsArr.length; i++) {
    if (unicDates.some((date) => date === visitsArr[i].date)) {
      continue;
    } else {
      unicDates.push(visitsArr[i].date);
    }
  }

  function forCountingVisits(dateInVisitsArr) {
    return visitsArr.reduce(
      (acc, item) => (item.date === dateInVisitsArr ? acc + 1 : acc),
      0
    );
  }
  return unicDates.map((visit) => {
    return { date: visit, visits: forCountingVisits(visit) };
  });
}

console.log(getVisitsByDay(visits));

//сначала я думала, что нужно отсортировать результат по дате, но потом поняла, что это не требуется
//но чисто ради интереса: а почему сортировка в данном случае не работает? из-за строкового формата?

// return unicDates
//   .map((visit) => {
//     return { date: visit, visits: forCountingVisits(visit) };
//   })
//   .sort((date1, date2) => date1.date - date2.date);
