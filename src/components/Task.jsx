import React, { useState } from "react"

const Task = ({ task, updateTask, deleteTask, index }) => {
  const [isEdit, setisEdit] = useState(false)
  const [newText, setnewText] = useState(task.text)
  return (
    <div className="task">
      {index + 1}.
      {isEdit === false ? (
        <p data-testid={task.id}
          onDoubleClick={() => {
            setisEdit(true)
          }}
        >
          {task.text}
        </p>
      ) : (
        <input
          type="text"
          value={newText}
          onChange={(e) => {
            setnewText(e.target.value)
          }}
          onKeyPress={(e)=>{
            if(e.key === "Enter"){
              updateTask(task.id, newText)
              setisEdit(false)
            }
          }}
        />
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
