const ListTasks = (props) => {
  return (<div>
    {props.toDo.map((task, index) => {
      return (
        <p>
          {index + 1}. {task.text}
        </p>
      )
    })}
  </div> )

}

export default ListTasks
      
