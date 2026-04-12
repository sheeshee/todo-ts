import type { Task } from '../types/task.ts'


type AddTaskFormProps = {
  addTask: (task: Task) => void
}


const AddTaskForm = ({ addTask }: AddTaskFormProps) => {
  const handleSubmit = (e: FormData) => {
    const description = e.get("description")
    const due = e.get("due")
    if (typeof description !== "string" || typeof due !== "string"){
      throw new Error("unexpected form data")
    }

    const url = `${import.meta.env.VITE_API_URL}/tasks`
    fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        description, due
      })
    }).then(
      resp => resp.json()
    ).then(
      data => addTask({id: data.id, description: description, due: new Date(due), isComplete: false})
    )
  }
  return (
    <form className="addTaskForm" action={handleSubmit}>
      <input name="description" type="text" placeholder="What to do..." required />
      <input name="due" type="date" required />
      <input type="submit" value="Add Task"/>
    </form>
  )
}

export default AddTaskForm;
