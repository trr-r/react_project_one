const ListTasks = ({ toDo, deleteTask }) => {
  return (
    <div>
      {toDo.map((task, index) => {
        return (
          <div key={task.id} className="task">
            <p>
              {index + 1}. {task.text}
            </p>
            <button
              className="btn"
              onClick={() => {
                deleteTask(task.id)
              }}
            >
              X
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default ListTasks
