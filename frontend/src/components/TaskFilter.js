import "../styles/TaskFilter.css";

function TaskFilter({ filter, onChange }) {
  return (
    <div className="task-filter">
      <button
        type="button"
        className={filter === "all" ? "active" : ""}
        onClick={() => onChange("all")}
      >
        All
      </button>
      <button
        type="button"
        className={filter === "completed" ? "active" : ""}
        onClick={() => onChange("completed")}
      >
        Completed
      </button>
      <button
        type="button"
        className={filter === "pending" ? "active" : ""}
        onClick={() => onChange("pending")}
      >
        Pending
      </button>
    </div>
  );
}

export default TaskFilter;
