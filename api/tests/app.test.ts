import { test, beforeEach } from "node:test"
import assert from "node:assert"
import supertest from "supertest"
import app from "../src/app.ts"
import { db } from "../src/db.ts"

const api = supertest(app)

beforeEach(async () => db.reset())


test("pongs ping", async () => {
  const response = await api.get('/ping')
  assert.strictEqual(response.text, "pong")
})


test("creates task", async () => {
  const response = await api
    .post('/tasks')
    .send({
      description: "some task description",
      due: "2026-01-01",
      isComplete: false
    })
    .expect(201)

  assert.strictEqual(response.body.id, 1)
})


test("fetches task", async () => {
  db.add({
    description: "some task",
    due: "2026-01-01",
    isComplete: false
  })

  const response = await api
    .get('/tasks/1')
    .expect(200)

  assert.deepStrictEqual(response.body, {
    id: 1,
    description: "some task",
    due: "2026-01-01",
    isComplete: false,
  })
})


test("deletes task", async () => {
  db.add({
    description: "some task",
    due: "2026-01-01",
    isComplete: false
  })

  await api.delete("/tasks/1").expect(200)

  assert.strictEqual(db.get(1), undefined)
})


test("lists tasks", async () => {
  db.add({
    description: "one",
    due: "2026-01-01",
    isComplete: true
  })
  db.add({
    description: "two",
    due: "2026-01-01",
    isComplete: true
  })

  const response = await api.get("/tasks/").expect(200)

  assert.deepStrictEqual(
    response.body,
    [
      {
        description: 'one',
        due: '2026-01-01',
        id: 1,
        isComplete: true
      },
      {
        description: "two",
        due: "2026-01-01",
        id: 2,
        isComplete: true,
      }
    ]
  )
})

