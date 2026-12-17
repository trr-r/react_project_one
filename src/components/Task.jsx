import React, { useState } from "react"

const Task = ({ task, updateTask, deleteTask, index }) => {
  const [isEdit, setisEdit] = useState(false)
  return (
    <div className="task">
      {index + 1}.
      {isEdit === false ? (
        <p
          onDoubleClick={() => {
            //updateTask()
            setisEdit(true)
          }}
        >
           {task.text}
        </p>
      ) : (
        <input type="text" value={task.text} />
      )}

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
}

export default Task
