// - Проверка лимитов тарифа

//     В SaaS-приложении тариф может ограничивать количество проектов, пользователей и хранилище.
// Верни `true`, если хотя бы один лимит превышен, и `false`, если все значения находятся в пределах тарифа.

//     // Вход:
const limits = [
  { name: "projects", used: 8, max: 10 },
  { name: "users", used: 12, max: 10 },
  { name: "storageGb", used: 40, max: 50 },
];

//     // Вызов:
//     const result = hasExceededLimits(limits);

//     // Ожидаемый результат:
//     const expected = true;

function hasExceededLimits(limitsArr) {
  return limitsArr.some((limit) => limit.used > limit.max);
}

console.log(hasExceededLimits(limits));
