function TaskItem({ task, onToggle, onDelete }) {
  const isCompleted = task.status === 'Completed' || Boolean(task.completed);

  return (
    <li className={`task-item ${isCompleted ? 'completed' : ''}`}>
      <label className="task-label">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle(task)}
        />
        <span>{task.title}</span>
      </label>
      <button type="button" onClick={() => onDelete(task._id)}>
        Delete
      </button>
    </li>
  );
}

export default TaskItem;