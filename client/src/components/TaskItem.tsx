import type { Task } from '../types/task.ts'

const TaskItem = ({description, isComplete, due}: Task) => {
  return (
    <>{description} ({isComplete}) [{due.toDateString()}]</>
  )
};

export default TaskItem;
