type Task = {
  description: string
  isComplete: boolean
  due: Date
}

const TaskItem = ({description, isComplete, due}: Task) => {
  return (
    <>{description} ({isComplete}) [{due.toDateString()}]</>
  )
};

export type { Task };
export default TaskItem;
