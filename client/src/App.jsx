
import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load tasks from MongoDB
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Could not load tasks');

        const data = await response.json();
        setTasks(data);
      } catch (err) {
        setError('Unable to connect to the backend. Please check the server.');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  // Add a new task
  const addTask = async (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    try {
      setError('');
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: newTask.trim() })
      });

      if (!response.ok) throw new Error('Could not add task');

      const savedTask = await response.json();
      setTasks((previous) => [savedTask, ...previous]);
      setNewTask('');
    } catch (err) {
      setError('Unable to add task. Please try again.');
    }
  };

  // Mark task as completed or pending
  const toggleTask = async (task) => {
    try {
      setError('');
      const response = await fetch(`${API_URL}/${task._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: task.title,
          completed: !task.completed
        })
      });

      if (!response.ok) throw new Error('Could not update task');

      const updatedTask = await response.json();

      setTasks((previous) =>
        previous.map((item) =>
          item._id === updatedTask._id ? updatedTask : item
        )
      );
    } catch (err) {
      setError('Unable to update task. Please try again.');
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      setError('');
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Could not delete task');

      setTasks((previous) => previous.filter((task) => task._id !== id));
    } catch (err) {
      setError('Unable to delete task. Please try again.');
    }
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const pendingCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1>My To-Do List</h1>
        <p className="subtitle">Organize your day, one task at a time!</p>

        <form className="task-form" onSubmit={addTask}>
          <input
            type="text"
            placeholder="Enter a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit">Add Task</button>
        </form>

        {error && <p className="error-message">{error}</p>}

        <div className="task-stats">
          <span>Total: {tasks.length}</span>
          <span>Pending: {pendingCount}</span>
          <span>Completed: {completedCount}</span>
        </div>

        <div className="filter-buttons">
          <button
            className={filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button
            className={filter === 'pending' ? 'active' : ''}
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button
            className={filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>

        {loading ? (
          <p className="empty-message">Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <p className="empty-message">No tasks found. Add a task!</p>
        ) : (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li key={task._id} className={task.completed ? 'completed' : ''}>
                <span
                  className="task-title"
                  onClick={() => toggleTask(task)}
                >
                  {task.title}
                </span>

                <div className="task-actions">
                  <button
                    className="complete-btn"
                    onClick={() => toggleTask(task)}
                  >
                    {task.completed ? 'Undo' : 'Complete'}
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => deleteTask(task._id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;
