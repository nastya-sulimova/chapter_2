// - Меню для роли пользователя

//     В интерфейсе разные пункты меню могут быть доступны разным ролям.
// Верни пункты, которые можно показать пользователю, и преобразуй их в массив объектов с `label` и `path`.

//     // Вход:
const menuItems = [
  { title: "Dashboard", path: "/", roles: ["admin", "manager", "user"] },
  { title: "Users", path: "/users", roles: ["admin"] },
  { title: "Reports", path: "/reports", roles: ["admin", "manager"] },
  { title: "Settings", path: "/settings", roles: ["admin"] },
];
const role = "manager";

//     // Вызов:
//     const result = getMenuForRole(menuItems, role);

//     // Ожидаемый результат:
//     const expected = [
//       { label: "Dashboard", path: "/" },
//       { label: "Reports", path: "/reports" }
//     ];

function getMenuForRole(arr, userRole) {
  return arr
    .filter((item) => item.roles.some((item) => item === userRole))
    .map((item) => ({ label: item.title, path: item.path }));
}

console.log(getMenuForRole(menuItems, role));
