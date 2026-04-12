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

  get(id: number){
    return this.tasks.get(id)
  }

  delete(id: number){
    this.tasks.delete(id)
  }

  list(){
    return Array.from(this.tasks, ([key, value]) => ({ id: key, ...value }))
  }

  update(id: number, task: Task){
    this.tasks.set(id, task)
  }
}

const db = new InMemoryDatabase()

export { db };
