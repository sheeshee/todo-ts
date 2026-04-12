import type { Task } from '../types/task.ts'

type TaskItemProps = {
  task: Task
  removeTask: (id: number) => void
  setTaskCheckState: (id: number, isComplete: boolean) => void
}

const TaskItem = ({task, removeTask, setTaskCheckState}:TaskItemProps) => {

  const handleCheck = () => {
    // update server state
    // update react state
    const url = `${import.meta.env.VITE_API_URL}/tasks/${task.id}`
    fetch(url, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isComplete: !task.isComplete })
    }).then(
      resp => resp.json()
    ).then(
      data => setTaskCheckState(task.id, data.isComplete) // somehow update react state
    )
  }

  const handleDelete = () => {
    const url = `${import.meta.env.VITE_API_URL}/tasks/${task.id}`
    fetch(url, { method: "DELETE" }).then(
      () => removeTask(task.id)
    )
  }

  return (
    <div>
      {task.description} [{task.due.toDateString()}]
      <input checked={task.isComplete} type="checkbox" onChange={handleCheck}/>
      <button onClick={handleDelete}>Delete</button>
    </div>
  )
};

export default TaskItem;
