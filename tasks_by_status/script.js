// - Колонки доски задач

//     Для канбан-доски задачи нужно разложить по колонкам в зависимости от статуса.
// Сформируй объект, где ключ — статус, а значение — массив задач с этим статусом.

//     // Вход:
const tasks = [
  { id: 1, title: "Design form", status: "todo" },
  { id: 2, title: "Build API", status: "inProgress" },
  { id: 3, title: "Write tests", status: "todo" },
  { id: 4, title: "Deploy", status: "done" },
];

//     // Вызов:
//     const result = groupTasksByStatus(tasks);

//     // Ожидаемый результат:
//     const expected = {
//       todo: [
//         { id: 1, title: "Design form", status: "todo" },
//         { id: 3, title: "Write tests", status: "todo" }
//       ],
//       inProgress: [
//         { id: 2, title: "Build API", status: "inProgress" }
//       ],
//       done: [
//         { id: 4, title: "Deploy", status: "done" }
//       ]
//     };

//#1
// function groupTasksByStatus(arr) {
//   let objExpected = {};
//   objExpected.todo = arr.filter((item) => item.status === "todo");
//   objExpected.inProgress = arr.filter((item) => item.status === "inProgress");
//   objExpected.done = arr.filter((item) => item.status === "done");
//   return objExpected;
// }

// console.log(groupTasksByStatus(tasks));

//#2
function groupTasksByStatus(arr) {
  const objExpected = {};
  for (let item of arr) {
    objExpected[item.status] = arr.filter((el) => el.status === item.status);
  }
  return objExpected;
}

console.log(groupTasksByStatus(tasks));

//#2
// function groupTasksByStatus(arr) {
//   let objExpected = {};

//   for (let ite of arr) {
//     objExpected[ite.status] = arr.filter(
//       // (item, index) => item.status.includes(arr[index].status)
//       (itemm) => itemm.status===ite.status

//       // Object.values(item)[2],
//       // console.log(Object.values(item)[2]),
//       // console.log(Object.keys(item))
//     );
//   }

//   // for (let item of arr) {
//   //   objExpected[item.status] = arr.filter((item) => {
//   //     for (let key in objExpected) {
//   //       item.status === key;
//   //       // console.log(key);
//   //     }
//   //   });
//   // }

//   // function forThisShit() {
//   //   for (let key in objExpected) {
//   //     console.log(key);
//   //   }
//   // }

//   //   objExpected.todo = arr.filter((item) => item.status === "todo");
//   //   objExpected.inProgress = arr.filter((item) => item.status === "inProgress");
//   //   objExpected.done = arr.filter((item) => item.status === "done");
//   return objExpected;
// }

// console.log(groupTasksByStatus(tasks));
