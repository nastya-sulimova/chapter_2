// - Проверка обязательных шагов

//     Перед публикацией сущности приложение может проверять, завершены ли все обязательные шаги настройки.
// Верни `true`, если каждый обязательный шаг завершен, и `false`, если хотя бы один обязательный шаг еще не готов.

//     // Вход:
const steps = [
  { id: "profile", required: true, completed: true },
  { id: "billing", required: true, completed: false },
  { id: "avatar", required: false, completed: false },
];

//     // Вызов:
//     const result = canPublish(steps);

//     // Ожидаемый результат:
//     const expected = false;

function canPublish(stepsArr) {
  return stepsArr.filter((item) => item.required).every((el) => el.completed);
}

console.log(canPublish(steps));
