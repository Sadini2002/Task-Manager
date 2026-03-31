import express from "express";
import cors from "cors";
import { Task } from "./models/Task";

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// in-memory data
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
    task.id === id
      ? { ...task, completed: !task.completed }
      : task
  );

  res.json({ message: "Updated" });
});

// start server
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});