import express from "express";
import type { Request, Response } from "express";


const app = express()

app.get("/", (req: Request, resp: Response) => {
  resp.send("Hello, World")
})

app.listen(3001)
