import TaskItem from './TaskItem.tsx'
import type { Task } from '../types/task.ts'


type TaskListProps = {
  tasks: Task[]
  removeTask: (id: number) => void
  setTaskCheckState: (id: number, isComplete: boolean) => void
}

const TaskList = ({tasks, removeTask, setTaskCheckState}: TaskListProps)  => {
  return (
    <ol>
      {tasks.toSorted((a, b) => (a.isComplete - b.isComplete)).map((task, i) => <li key={i}>
        <TaskItem task={task} removeTask={removeTask} setTaskCheckState={setTaskCheckState} />
      </li>)}

    </ol>
  )
};

export default TaskList;
