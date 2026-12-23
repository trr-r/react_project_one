import React, { useState } from "react"
import ListTasks from "./ListTasks"
import AddTasks from "./AddTasks"

const TodoList = () => {
  const [newTask, setNewTask] = useState("")
  const [toDo, setToDo] = useState([
    { id: 1, text: "Задача 1" },
    { id: 2, text: "Задача 2" },
  ])

  function addTask() {
    const task = { id: Date.now(), text: newTask }
    setToDo([...toDo, task])
    setNewTask("")
  }

  function deleteTask(id){
    const result = toDo.filter((el)=>{
      return el.id != id
    })
    setToDo(result)
  }

  function updateTask(id, newText){
    const result = toDo.map((el)=>{
      if(id === el.id){
        return {
          ...el, text: newText
        }
      }
      else return el
    })
   setToDo(result)
  }

  return (
    <>
      <ListTasks toDo={toDo} deleteTask={deleteTask} updateTask={updateTask} />
      <AddTasks newTask={newTask} setNewTask={setNewTask} addTask={addTask} />
      <p >Количество задач: {toDo.length}</p>
    </>
  )
}

export default TodoList
