const AddTaskForm = () => {
  const handleSubmit = (e: FormData) => {
    const description = e.get("description")
    const due = e.get("due")
    const url = `${import.meta.env.VITE_API_URL}/tasks`
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        description, due
      })
    })
  }
  return (
    <form action={handleSubmit}>
      <input name="description" type="text" placeholder="What to do..."/>
      <input name="due" type="date"/>
      <input type="submit" value="Add Task"/>
    </form>
  )
}

export default AddTaskForm;
