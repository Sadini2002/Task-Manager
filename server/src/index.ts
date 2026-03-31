import express from "express";
import cors from "cors";
import type { Task } from "./models/Task.js"; // ✅ add .js

const app = express();
app.use(cors());
app.use(express.json());

let tasks: Task[] = [];

// GET all tasks
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// ADD new task
app.post("/tasks", (req, res) => {
  const newTask: Task = {
    id: Date.now(),
    title: req.body.title,
    completed: false,
  };

  tasks.push(newTask);
  res.json(newTask);
});

// DELETE task
app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  tasks = tasks.filter((task) => task.id !== id);
  res.json({ message: "Deleted" });
});

// TOGGLE task
app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  tasks = tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  res.json({ message: "Updated" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});