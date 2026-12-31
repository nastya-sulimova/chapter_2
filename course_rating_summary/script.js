// - Сводка по оценкам курса

//     На странице курса нужно показать среднюю оценку и количество опубликованных отзывов.
// Учитывай только отзывы со статусом `"published"` и верни объект со средней оценкой и количеством учтенных отзывов.

//     // Вход:
const reviews = [
  { id: 1, status: "published", rating: 5 },
  { id: 2, status: "draft", rating: 1 },
  { id: 3, status: "published", rating: 4 },
  { id: 4, status: "published", rating: 3 },
];

//     // Вызов:
//     const result = getCourseRatingSummary(reviews);

//     // Ожидаемый результат:
//     const expected = {
//       averageRating: 4,
//       reviewsCount: 3
//     };

function getCourseRatingSummary(reviewsArr) {
  let filterredArr = reviewsArr.filter(
    (review) => review.status === "published"
  );
  const totals = filterredArr.reduce(
    (acc, review) => {
      return {
        sum: acc.sum + review.rating,
        count: acc.count + 1,
      };
    },
    { sum: 0, count: 0 }
  );

  return {
    averageRating: totals.sum / totals.count,
    reviewsCount: totals.count,
  };
}

console.log(getCourseRatingSummary(reviews));
