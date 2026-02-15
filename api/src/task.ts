type Task = {
  due: Date
  isComplete: boolean
  description: string
}

const validateTask = (data: unknown) => {
  if (data === null || data === undefined) {
    throw Error('data is null or undefined')
  }

  if (typeof data !== "object"){
    throw Error('data must be an object')
  }

  let isComplete = false;

  if ("isComplete" in data){
    if (typeof data.isComplete === "boolean"){
      isComplete = data.isComplete
    } else {
      throw Error("isComplete must be a boolean if provided")
    }
  }

  if (!("description" in data)){
    throw Error('description is required')
  }

  if (!("due" in data)){
    throw Error("due is required")
  }

  if (typeof data.description !== "string"){
    throw Error("description must be a string")
  }

  let due;

  if (typeof data.due === "string"){
    due = new Date(data.due)
    if (isNaN(due.getTime())){
      throw Error("due must be a valid ISO date string")
    }
  } else {
    throw Error("due must be a string object")
  }

  return {
    isComplete: isComplete,
    description: data.description,
    due: due
  }
}

export { validateTask, type Task }
