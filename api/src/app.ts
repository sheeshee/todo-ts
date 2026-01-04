import express from "express";
import bodyParser from "body-parser";
import type { Request, Response } from "express";
import { db } from "./db.ts";

const app = express()

app.use(bodyParser.json())

app.get("/", (req: Request, resp: Response) => {
  resp.send("Hello, World")
})

app.get("/ping", (req: Request, resp: Response) => {
  resp.send("pong")
})

app.post("/task", (req: Request, resp: Response) => {
  const task = req.body
  const id = db.add(task)
  resp.status(201).json({"id": id})
})

export default app;
