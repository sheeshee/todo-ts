import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import type { Request, Response } from "express";
import { db } from "./db.ts";
import { validateTask } from "./task.ts";

const app = express()

app.use(bodyParser.json())
app.use(cors())

app.get("/", (req: Request, resp: Response) => {
  resp.send("Hello, World")
})

app.get("/ping", (req: Request, resp: Response) => {
  resp.send("pong")
})


app.get("/tasks", (req: Request, resp: Response) => {
  resp.send(db.list())
})


app.post("/tasks", (req: Request, resp: Response) => {
  const task = validateTask(req.body)
  const id = db.add(task)
  resp.status(201).json({"id": id})
})


app.get("/tasks/:id", (req: Request, resp: Response) => {
  const id = req.params.id
  if (!id){
    resp.status(400).send()
  } else {
    const task = db.get(parseInt(id))
    resp.json({id: parseInt(id), ...task})
  }
})


app.delete("/tasks/:id", (req: Request, resp: Response) => {
  const id = req.params.id
  if (!id){
    resp.status(400).send()
  } else {
    db.delete(parseInt(id))
    resp.status(200).send()
  }
})

export default app;
