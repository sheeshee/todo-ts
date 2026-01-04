import type { Task } from "./task.ts"

class InMemoryDatabase {
  idCounter
  tasks

  constructor(){
    this.tasks = new Map<number, Task>()
    this.idCounter = 0
  }

  add(task: Task) {
    this.idCounter++
    this.tasks.set(this.idCounter, task)
    return this.idCounter
  }

  reset(){
    this.tasks = new Map<number, Task>()
    this.idCounter = 0
  }
}

const db = new InMemoryDatabase()

export { db };
