import { useEffect, useRef, useState } from "react";
import TaskItem from "./TaskItem";
import "../styles/TaskList.css";

function TaskList({ tasks, onEdit, onDelete, onToggle }) {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [withTransition, setWithTransition] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const isAnimatingRef = useRef(false);

  const taskIds = tasks.map((task) => task.id).join(",");

  useEffect(() => {
    isAnimatingRef.current = false;
    setWithTransition(false);
    setCurrentIndex(1);
    setIsAnimating(false);
  }, [taskIds]);

  if (tasks.length === 0) {
    return <p>No tasks to show.</p>;
  }

  if (tasks.length === 1) {
    return (
      <div className="carousel">
        <TaskItem
          task={tasks[0]}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggle={onToggle}
        />
      </div>
    );
  }

  const slides = [tasks[tasks.length - 1], ...tasks, tasks[0]];

  function goNext() {
    if (isAnimatingRef.current) {
      return;
    }

    isAnimatingRef.current = true;
    setWithTransition(true);
    setIsAnimating(true);
    setCurrentIndex((index) => index + 1);
  }

  function goPrev() {
    if (isAnimatingRef.current) {
      return;
    }

    isAnimatingRef.current = true;
    setWithTransition(true);
    setIsAnimating(true);
    setCurrentIndex((index) => index - 1);
  }

  function handleTransitionEnd(event) {
    if (event.target !== event.currentTarget) {
      return;
    }

    if (event.propertyName !== "transform") {
      return;
    }

    if (currentIndex === slides.length - 1) {
      setWithTransition(false);
      setCurrentIndex(1);
    } else if (currentIndex === 0) {
      setWithTransition(false);
      setCurrentIndex(tasks.length);
    }

    isAnimatingRef.current = false;
    setIsAnimating(false);
  }

  return (
    <div className="carousel">
      <div className="carousel-controls">
        <button type="button" onClick={goPrev} disabled={isAnimating}>
          Previous
        </button>
        <button type="button" onClick={goNext} disabled={isAnimating}>
          Next
        </button>
      </div>

      <div className="carousel-viewport">
        <div
          className="carousel-track"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
            transition: withTransition ? "transform 0.35s ease" : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((task, index) => (
            <div className="carousel-slide" key={`${task.id}-${index}`}>
              <TaskItem
                task={task}
                onEdit={onEdit}
                onDelete={onDelete}
                onToggle={onToggle}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TaskList;
