import TaskItem from './TaskItem.tsx'
import type { Task } from '../types/task.ts'


type TaskListProps = {
  tasks: Task[]
}

const TaskList = ({tasks}: TaskListProps)  => {
  return (
    <ol>
      {tasks.map((task, i) => <li key={i}>
        <TaskItem
          description={task.description}
          due={task.due}
          isComplete={task.isComplete}
        />
      </li>)}

    </ol>
  )
};

export default TaskList;
