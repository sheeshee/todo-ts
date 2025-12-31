import express from "express";
import type { Request, Response } from "express";


const app = express()

app.get("/", (req: Request, resp: Response) => {
  resp.send("Hello, World")
})

app.get("/ping", (req: Request, resp: Response) => {
  resp.send("pong")
})

export default app;
