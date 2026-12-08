// const arr = [23,66,78]
// const result = arr.map((el)=>{
//     //console.log(el)
//     return 'текст'
// })
// console.log(result)

// console.log(Math.random())

const arr = [
    { id: 1, text: "Задача 1" },
    { id: 2, text: "Задача 2" },
    { id: 3, text: "Задача 3" },
  ]

function deleteTask(id){
    const result = arr.filter((el)=>{
        return el.id != id
    })
    console.log(result)
}

deleteTask(2)