// ! TASK 1

const user = {
  name: "Aibek",
  age: 10,
  isStudent: true,
  hasSubscription: false,
};

// Нужно написать код, который определяет доступ к платформе по правилам:

// если возраст меньше 18 → "Доступ запрещён"

// если возраст 18 и больше:

// если есть подписка → "Полный доступ"

// если нет подписки, но пользователь студент → "Пробный доступ"

// если нет подписки и не студент → "Доступ запрещён"

// Результат вывести в консоль.

// ❗ Использовать if / else if / else
// ❗ Тернарный оператор использовать нельзя

if (user.age >= 18) {
  if (user.hasSubscription) {
    console.log("Полный доступ");
  } else if (user.isStudent) {
    console.log("Пробный период");
  } else {
    console.log("Доступ запрещен");
  }
} else {
  console.log("Доступ запрещен");
}

// ! TASK 2

const numbers = [4, -2, 7, 0, -9, 3, 12, -5];

// Используя один цикл for, нужно:
// Посчитать количество положительных, отрицательных и нулевых чисел

// Найти сумму только положительных чисел

// Найти минимальное число в массиве

// Вывести в консоль:
// количество положительных

// количество отрицательных

// количество нулей

// сумму положительных

// минимальное число

// ❗ Использовать Math.min нельзя
//  ❗ Использовать методы массивов нельзя

let positiveCount = 0;
let negativeCount = 0;
let zeroCount = 0;
let positiveSum = 0;

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] > 0) {
    positiveCount++;
    positiveSum += numbers[i];
  } else if (numbers[i] < 0) {
    negativeCount++;
  } else {
    zeroCount++;
  }
}

console.log(
  `Positive count is: ${positiveCount} || Negative count is: ${negativeCount} || Zero count is: ${zeroCount} || Sum of positive is: ${positiveSum}`
);

// ! TASK 3

// Дан массив задач:
const tasks = [
  { id: 1, title: "Learn JS", completed: true },
  { id: 2, title: "Learn CSS", completed: false },
  { id: 3, title: "Learn HTML", completed: true },
  { id: 4, title: "Learn React", completed: false },
];

// Нужно написать код, который:
// Получает массив выполненных задач (completed === true)

// Из полученного массива создаёт массив названий задач

// Выводит результат в консоль

// ❗ Использовать filter и map
//  ❗ Циклы использовать нельзя

const filtredAndMappedTasks = tasks
  .filter((item) => item.completed == true)
  .map((item) => item.title);

console.log(filtredAndMappedTasks);
