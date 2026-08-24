const express = require("express");

const router = express.Router();

const VALID_PRIORITIES = ["low", "medium", "high"];

let nextId = 4;

const tasks = [
  {
    id: 1,
    title: "Task 1",
    description: "go to gym",
    completed: false,
    createdAt: new Date(),
    priority: "medium",
  },
  {
    id: 2,
    title: "Task 2",
    description: "eat some protein",
    completed: false,
    createdAt: new Date(),
    priority: "low",
  },
  {
    id: 3,
    title: "Task 3",
    description: "finish my project",
    completed: true,
    createdAt: new Date(),
    priority: "high",
  },
];

function parseTaskId(param) {
  const id = Number(param);

  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  return id;
}

function findTaskById(id) {
  return tasks.find((task) => task.id === id);
}

function getTitleError(title) {
  if (typeof title !== "string" || title.trim() === "") {
    return "Title is required";
  }

  return null;
}

function getDescriptionError(description) {
  if (typeof description !== "string") {
    return "Description must be a string";
  }

  return null;
}

function getPriorityError(priority) {
  if (!VALID_PRIORITIES.includes(priority)) {
    return "Priority must be low, medium, or high";
  }

  return null;
}

router.get("/", (req, res) => {
  res.status(200).json(tasks);
});

router.post("/", (req, res) => {
  const { title, description, priority } = req.body;

  const titleError = getTitleError(title);
  if (titleError) {
    return res.status(400).json({ error: titleError });
  }

  const taskDescription = description === undefined ? "" : description;
  const descriptionError = getDescriptionError(taskDescription);
  if (descriptionError) {
    return res.status(400).json({ error: descriptionError });
  }

  const priorityError = getPriorityError(priority);
  if (priorityError) {
    return res.status(400).json({ error: priorityError });
  }

  const newTask = {
    id: nextId,
    title: title.trim(),
    description: taskDescription,
    completed: false,
    createdAt: new Date(),
    priority: priority,
  };

  nextId += 1;
  tasks.push(newTask);

  res.status(201).json(newTask);
});

router.put("/:id", (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "Invalid task ID" });
  }

  const task = findTaskById(id);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, description, priority, completed } = req.body;

  if (title !== undefined) {
    const titleError = getTitleError(title);
    if (titleError) {
      return res.status(400).json({ error: titleError });
    }
    task.title = title.trim();
  }

  if (description !== undefined) {
    const descriptionError = getDescriptionError(description);
    if (descriptionError) {
      return res.status(400).json({ error: descriptionError });
    }
    task.description = description;
  }

  if (priority !== undefined) {
    const priorityError = getPriorityError(priority);
    if (priorityError) {
      return res.status(400).json({ error: priorityError });
    }
    task.priority = priority;
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ error: "Completed must be a boolean" });
    }
    task.completed = completed;
  }

  res.status(200).json(task);
});

router.delete("/:id", (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "Invalid task ID" });
  }

  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);

  res.status(204).send();
});

router.patch("/:id/toggle", (req, res) => {
  const id = parseTaskId(req.params.id);
  if (id === null) {
    return res.status(400).json({ error: "Invalid task ID" });
  }

  const task = findTaskById(id);
  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.completed = !task.completed;

  res.status(200).json(task);
});

module.exports = router;
