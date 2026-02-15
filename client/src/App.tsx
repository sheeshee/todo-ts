import { useEffect, useState } from 'react'
import './App.css'
import AddTaskForm from './components/AddTaskForm'
import TaskList from './components/TaskList';
import type { Task } from './components/TaskItem';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const initTasks = (json) => {
    const tasks = json.map(item => ({ ...item, due: new Date(item.due)}));
    setTasks(tasks);
  }

  useEffect(() => {
    const url = `${import.meta.env.VITE_API_URL}/tasks`;
    fetch(url)
      .then(response => response.json())
      .then(data => initTasks(data))
  }, [])

  return (
    <>
      <AddTaskForm />
      <TaskList tasks={tasks}/>
    </>
  )
}

export default App
