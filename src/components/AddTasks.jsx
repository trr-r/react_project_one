const AddTasks = ({newTask, setNewTask, addTask}) => {
  return (
    <div>
      <p>Укажите текст задачи:</p>
      <input
        type="text"
        value={newTask}
        onChange={(e) => {
          setNewTask(e.target.value)
        }}
      />
      <button onClick={addTask}>Добавить</button>
    </div>
  )
}

export default AddTasks
