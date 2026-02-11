const AddTaskForm = () => {
  const handleSubmit = (e: FormData) => {
    const task = e.get("task")
    const url = `${import.meta.env.VITE_API_URL}/tasks`
    fetch(url, {
      method: "POST",
      body: JSON.stringify({
        task: task
      })
    })
  }
  return (
    <form action={handleSubmit}>
      <input name="task" type="text" placeholder="What to do..."/>
      <input type="submit" value="Add Task"/>
    </form>
  )
}

export default AddTaskForm;
