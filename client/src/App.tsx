import { useEffect, useState } from 'react'
import './App.css'
import AddTaskForm from './components/AddTaskForm'
import TaskList from './components/TaskList';
import type { Task } from './types/task.ts';

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const initTasks = (json) => {
    const tasks = json.map(item => ({ ...item, due: new Date(item.due)}));
    setTasks(tasks);
  }

  const addTask = (task: Task) => {
    setTasks( prevTasks => [...prevTasks, task] )
  }

  const removeTask = (id: number) => {
    setTasks( prevTasks => prevTasks.filter( t => t.id !== id) )
  }

  const setTaskCheckState = (id: number, isComplete: boolean) => {
    setTasks( prevTasks => prevTasks.map( t => t.id === id? { ...t, isComplete: isComplete } : t ) )
  }

  useEffect(() => {
    const url = `${import.meta.env.VITE_API_URL}/tasks`;
    fetch(url)
      .then(response => response.json())
      .then(data => initTasks(data))
  }, [])

  return (
    <>
      <h1>To Do</h1>
      <AddTaskForm addTask={addTask} />
      <TaskList tasks={tasks} removeTask={removeTask} setTaskCheckState={setTaskCheckState} />
    </>
  )
}

export default App
