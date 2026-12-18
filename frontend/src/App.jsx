import { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { getTasks, createTask, updateTask, deleteTask } from './services/taskService';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [error, setError] = useState('');

  const loadTasks = async () => {
    try {
      setError('');
      const res = await getTasks();
      const list = Array.isArray(res.data) ? res.data : (res.data?.data ?? []);
      setTasks(list);
    } catch {
      setError('Backend API se tasks load nahi ho paaye.');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleAddTask = async (input) => {
    try {
      setError('');
      const rawTitle = typeof input === 'string' ? input : input?.title;
      const title = typeof rawTitle === 'string' ? rawTitle.trim() : '';
      if (!title) return;

      const res = await createTask({ title });
      const created = res.data?.data ?? res.data;
      if (created && created._id) {
        setTasks((prev) => [created, ...prev]);
      } else {
        await loadTasks();
      }
    } catch {
      setError('Task add nahi ho paaya.');
    }
  };

  const handleToggleTask = async (task) => {
    try {
      setError('');
      const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
      const res = await updateTask(task._id, { status: nextStatus });
      const updated = res.data?.data ?? res.data;
      setTasks((prev) =>
        prev.map((t) =>
          t._id === task._id
            ? (updated?._id ? updated : { ...t, status: nextStatus })
            : t
        )
      );
    } catch {
      setError('Task status update nahi ho paaya.');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      setError('');
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setError('Task delete nahi ho paaya.');
    }
  };

  const pendingCount = tasks.filter(
    (task) => task.status !== 'Completed' && !task.completed
  ).length;
  const completedCount = tasks.length - pendingCount;

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'Pending') {
      return task.status !== 'Completed' && !task.completed;
    }
    if (filter === 'Completed') {
      return task.status === 'Completed' || Boolean(task.completed);
    }
    return true;
  });

  return (
    <div className="app">
      <h1>Task Manager</h1>
      <TaskForm onAdd={handleAddTask} />
      <div className="filters">
        <button
          type="button"
          className={filter === 'All' ? 'active' : ''}
          onClick={() => setFilter('All')}
        >
          All ({tasks.length})
        </button>
        <button
          type="button"
          className={filter === 'Pending' ? 'active' : ''}
          onClick={() => setFilter('Pending')}
        >
          Pending ({pendingCount})
        </button>
        <button
          type="button"
          className={filter === 'Completed' ? 'active' : ''}
          onClick={() => setFilter('Completed')}
        >
          Completed ({completedCount})
        </button>
      </div>
      {error && <p className="error">{error}</p>}
      <TaskList
        tasks={filteredTasks}
        onToggle={handleToggleTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}

export default App;