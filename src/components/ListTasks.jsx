import Task from "./Task"

const ListTasks = ({ toDo, deleteTask, updateTask }) => {
  return (
    <div>
      {toDo.map((task, index) => {
        return (
          <Task 
          task={task} 
          index={index}
          updateTask={updateTask} 
          deleteTask={deleteTask}
          key={task.id}
          />
        )
      })}
    </div>
  )
}

export default ListTasks
