// - Поиск конфликтов бронирования

//     При выборе времени встречи нужно проверить, пересекается ли новый слот с уже существующими бронированиями.
// Верни `true`, если найдено хотя бы одно пересечение по времени, иначе верни `false`.

//     // Вход:
const bookings = [
  { id: 1, start: 10, end: 12 },
  { id: 2, start: 13, end: 15 },
  { id: 3, start: 16, end: 18 },
];
const newBooking = { start: 11, end: 14 };

//     // Вызов:
//     const result = hasBookingConflict(bookings, newBooking);

//     // Ожидаемый результат:
//     const expected = true;

function hasBookingConflict(bookingsArr, newBookingObj) {
  let result = false;
  for (let i = 0; i < bookingsArr.length; i++) {
    if (
      (bookingsArr[i].start <= newBookingObj.start &&
        bookingsArr[i].end >= newBookingObj.start) ||
      (bookingsArr[i].end >= newBookingObj.end &&
        bookingsArr[i].start <= newBookingObj.end)
    ) {
      result = true;
    }
  }
  return result;
}

console.log(hasBookingConflict(bookings, newBooking));
