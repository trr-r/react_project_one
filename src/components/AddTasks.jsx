const AddTasks = (props) => {
  return (
    <div>
      <p>Укажите текст задачи:</p>
      <input
        type="text"
        value={props.newTask}
        onChange={(e) => {
          props.setNewTask(e.target.value)
        }}
      />
      <button onClick={props.addTask}>Добавить</button>
    </div>
  )
}

export default AddTasks
