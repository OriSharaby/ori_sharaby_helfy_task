import "../styles/TaskItem.css";

function TaskItem({ task, onEdit, onDelete, onToggle }) {
  return (
    <div className={task.completed ? "task-item completed" : "task-item"}>
      <h2>{task.title}</h2>
      <p>{task.description}</p>
      <p>
        Priority: <span className={`priority ${task.priority}`}>{task.priority}</span>
      </p>
      <p>Status: {task.completed ? "Completed" : "Pending"}</p>
      <div className="task-actions">
        <button type="button" onClick={() => onToggle(task.id)}>
          {task.completed ? "Mark Pending" : "Mark Completed"}
        </button>
        <button type="button" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
