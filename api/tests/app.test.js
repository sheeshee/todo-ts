import { test } from "node:test"
import assert from "node:assert"
import supertest from "supertest"
import app from "../src/app.ts"

const api = supertest(app)

test("ping pongs", async () => {
  const response = await api.get('/ping')
  assert.strictEqual(response.text, "pong")
})

