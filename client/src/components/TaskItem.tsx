type Task = {
  description: string
  isComplete: boolean
  due: Date
}

const Task = ({description, isComplete, due}: Task) => {
  return (
    <>{description} ({isComplete}) [{due}]</>
  )
};

export default Task;
