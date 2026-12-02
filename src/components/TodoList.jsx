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
  }

  return (
    <>
      <ListTasks toDo={toDo} />
      <AddTasks newTask={newTask} setNewTask={setNewTask} addTask={addTask} />
      <p >Количество задач: {toDo.length}</p>
    </>
  )
}

export default TodoList
