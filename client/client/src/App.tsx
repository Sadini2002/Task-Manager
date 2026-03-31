import { useEffect, useState } from "react";
import type { Task } from "./types/Task";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState<string>("");

  // GET tasks from backend
  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/tasks");
    const data: Task[] = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ADD task
  const addTask = async () => {
    if (!title) return;

    await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    fetchTasks();
  };

  // DELETE task
  const deleteTask = async (id: number) => {
    await fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE",
    });
    fetchTasks();
  };

  // TOGGLE task
  const toggleTask = async (id: number) => {
    await fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PUT",
    });
    fetchTasks();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Task Manager</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span
              onClick={() => toggleTask(task.id)}
              style={{
                cursor: "pointer",
                textDecoration: task.completed ? "line-through" : "none",
              }}
            >
              {task.title}
            </span>

            <button onClick={() => deleteTask(task.id)}> ❌ </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;