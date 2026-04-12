import type { Task } from '../types/task.ts'
import { FaCheckSquare, FaRegSquare, FaTrash } from 'react-icons/fa'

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
    <>
      <span>{task.description}</span><span>{task.due.toLocaleDateString()}</span>
      <label>
      <input
        checked={task.isComplete}
        type="checkbox"
        onChange={handleCheck}
        style={{ display: 'none' }}
      />{task.isComplete ? <FaCheckSquare /> : <FaRegSquare /> }</label>
      <button className="trash-button" onClick={handleDelete}><FaTrash/></button>
    </>
  )
};

export default TaskItem;
