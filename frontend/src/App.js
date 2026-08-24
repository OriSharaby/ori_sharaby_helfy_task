import { useEffect, useState } from "react";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  toggleTask,
} from "./services/taskService";
import TaskForm from "./components/TaskForm";
import TaskFilter from "./components/TaskFilter";
import TaskList from "./components/TaskList";
import "./styles/app.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    async function loadTasks() {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (err) {
        setError("Could not load tasks");
      } finally {
        setIsLoading(false);
      }
    }

    loadTasks();
  }, []);

  async function handleCreate(taskData) {
    try {
      setError("");
      const newTask = await createTask(taskData);
      setTasks((currentTasks) => [...currentTasks, newTask]);
      return true;
    } catch (err) {
      setError("Could not create task");
      return false;
    }
  }

  async function handleUpdate(taskData) {
    try {
      setError("");
      const updatedTask = await updateTask(editingTask.id, taskData);
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === updatedTask.id ? updatedTask : task
        )
      );
      setEditingTask(null);
      return true;
    } catch (err) {
      setError("Could not update task");
      return false;
    }
  }

  async function handleFormSubmit(taskData) {
    if (editingTask) {
      return handleUpdate(taskData);
    }

    return handleCreate(taskData);
  }

  async function handleDelete(id) {
    const confirmed = window.confirm("Are you sure you want to delete this task?");

    if (!confirmed) {
      return;
    }

    try {
      setError("");
      await deleteTask(id);
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));

      if (editingTask && editingTask.id === id) {
        setEditingTask(null);
      }
    } catch (err) {
      setError("Could not delete task");
    }
  }

  async function handleToggle(id) {
    try {
      setError("");
      const updatedTask = await toggleTask(id);
      setTasks((currentTasks) =>
        currentTasks.map((task) =>
          task.id === updatedTask.id ? updatedTask : task
        )
      );
    } catch (err) {
      setError("Could not update task status");
    }
  }

  let filteredTasks = tasks;

  if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  } else if (filter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed);
  }

  return (
    <div className="app">
      <h1>Task Manager</h1>

      <TaskForm
        editingTask={editingTask}
        onSubmit={handleFormSubmit}
        onCancel={() => setEditingTask(null)}
      />

      {error && <p className="error">{error}</p>}

      {isLoading && <p>Loading tasks...</p>}

      {!isLoading && (
        <>
          <TaskFilter filter={filter} onChange={setFilter} />
          <TaskList
            tasks={filteredTasks}
            onEdit={setEditingTask}
            onDelete={handleDelete}
            onToggle={handleToggle}
          />
        </>
      )}
    </div>
  );
}

export default App;
