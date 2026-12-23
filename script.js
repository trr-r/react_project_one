// const arr = [23,66,78]
// const result = arr.map((el)=>{
//     //console.log(el)
//     return 'текст'
// })
// console.log(result)

// console.log(Math.random())

// const arr = [
//     { id: 1, text: "Задача 1" },
//     { id: 2, text: "Задача 2" },
//     { id: 3, text: "Задача 3" },
//   ]

// function deleteTask(id){
//     const result = arr.filter((el)=>{
//         return el.id != id
//     })
//     console.log(result)
// }

//deleteTask(2)

//3>5 ? console.log("5") : console.log("3")

// function updateTask(id, text){
//         for(let el of arr){
//             if(id === el.id){
//                 el.text = text
//             }
//         }
//         console.log(arr)
// }

updateTask(3, "Новая задача")

function updateTaskMap(id, newText){
    const result = arr.map((el)=>{
        if(id === el.id){
            return {
                ...el, text: newText
            }
        }
        else return el
    })
    console.log(result)
}

updateTaskMap(2, "Тест")

// Задача 1: Трансформация чисел
// Дан массив чисел. Создай функцию processNumbers(arr), которая:
// - Сначала через filter оставляет только числа больше 10
// - Потом через map умножает каждое на 2
// - Возвращает результат

// function processNumbers(arr) {
//   const largeNumbers = arr.filter((el) => {
//     return el > 10
//   })
//   const result = largeNumbers.map((el) => {
//     return el * 2
//   })
//   return result
// }

// console.log(processNumbers([5, 12, 8, 20, 15, 3])) 
// // [24, 40, 30]

// // Задача 2: Работа с пользователями
// // Дан массив объектов пользователей. Создай функцию getActiveEmails(users), которая:
// // - Через filter оставляет только активных (isActive: true)
// // - Через map извлекает их email
// // - Возвращает массив email-ов в нижнем регистре
// // const text = "Привет, WORLD!";
// // const lower = text.toLowerCase();

// const users = [
//   { name: "Ann", email: "ANN@mail.com", isActive: true },
//   { name: "Bob", email: "BOB@mail.com", isActive: false },
//   { name: "Tom", email: "TOM@mail.com", isActive: true },
// ]

// function getActiveEmails(users) {
//   const activeUsers = users.filter((el) => {
//     if (el.isActive === true) {
//       return el
//     }
//   })
//   const emailUsers = activeUsers.map((el) => {
//     return el.email.toLowerCase()
//   })
//   return emailUsers
// }

// console.log(getActiveEmails(users))
// // ['ann@mail.com', 'tom@mail.com']

// // Задача 3: Строки и длины
// // Дан массив слов. Создай функцию getLongWordsInfo(words), которая:
// // - Оставляет слова длиной больше 4 символов (filter)
// // - Возвращает массив объектов { word, length } (map)

// function getLongWordsInfo(words) {
//   const findWords = words.filter((el) => {
//     if (el.length > 4) {
//       return el
//     }
//   })
//   const result = findWords.map((el) => {
//     return {
//       word: el,
//       length: el.length,
//     }
//   })
//   return result
// }

// console.log(getLongWordsInfo(["cat", "elephant", "dog", "monkey"]))
// // [{ word: 'elephant', length: 8 }, { word: 'monkey', length: 6 }]
