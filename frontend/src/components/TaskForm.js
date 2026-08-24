import { useEffect, useState } from "react";
import "../styles/TaskForm.css";

function TaskForm({ editingTask, onSubmit, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
    } else {
      setTitle("");
      setDescription("");
      setPriority("medium");
    }

    setFormError("");
  }, [editingTask]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (title.trim() === "") {
      setFormError("Title is required");
      return;
    }

    setFormError("");

    const success = await onSubmit({
      title: title.trim(),
      description: description,
      priority: priority,
    });

    if (success && !editingTask) {
      setTitle("");
      setDescription("");
      setPriority("medium");
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Edit Task" : "Add Task"}</h2>

      {formError && <p className="error">{formError}</p>}

      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </label>

      <label>
        Description
        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />
      </label>

      <label>
        Priority
        <select
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
      </label>

      <div className="form-actions">
        <button type="submit">{editingTask ? "Save Changes" : "Add Task"}</button>
        {editingTask && (
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
