// - Список сотрудников по отделам

//     В HR-интерфейсе часто нужно получить сотрудников, сгруппированных по отделам.
// Учитывай только активных сотрудников и верни объект, где ключ — название отдела, а значение — массив имен сотрудников из этого отдела.

//     // Вход:
const employees = [
  { id: 1, name: "Anna", department: "Frontend", active: true },
  { id: 2, name: "Pavel", department: "Backend", active: true },
  { id: 3, name: "Maria", department: "Frontend", active: false },
  { id: 4, name: "Oleg", department: "Frontend", active: true },
  { id: 5, name: "Irina", department: "QA", active: true },
];

//     // Вызов:
//     const result = getActiveEmployeesByDepartment(employees);

//     // Ожидаемый результат:
//     const expected = {
//       Frontend: ["Anna", "Oleg"],
//       Backend: ["Pavel"],
//       QA: ["Irina"]
//     };

function getActiveEmployeesByDepartment(employeesArr) {
  return employeesArr
    .filter((item) => item.active)
    .reduce(
      (acc, employee) => {
        return {
          Frontend:
            employee.department === "Frontend"
              ? acc.Frontend.concat(employee.name)
              : acc.Frontend,
          Backend:
            employee.department === "Backend"
              ? acc.Backend.concat(employee.name)
              : acc.Backend,
          QA:
            employee.department === "QA"
              ? acc.QA.concat(employee.name)
              : acc.QA,
        };
      },
      { Frontend: [], Backend: [], QA: [] }
    );
}

console.log(getActiveEmployeesByDepartment(employees));
