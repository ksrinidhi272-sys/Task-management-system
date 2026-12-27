
import { useEffect, useState } from 'react';
import './App.css';

const API = 'https://task-manager-api-2026-hyzw.onrender.com/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [loading, setLoading] = useState(false);

  const loadTasks = async () => {
    try {
      const response = await fetch(API);

      if (!response.ok) {
        throw new Error('Failed to load tasks');
      }

      const data = await response.json();
      setTasks(Array.isArray(data) ? data : data.tasks || []);
    } catch (error) {
      console.error('Backend connection error:', error);
      alert('Cannot connect to backend. Please try again.');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          title,
          description,
          priority,
          dueDate
        })
      });

      if (!response.ok) {
        throw new Error('Could not create task');
      }

      setTitle('');
      setDescription('');
      setPriority('Medium');
      setDueDate('');

      await loadTasks();
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (task) => {
    const status =
      task.status === 'Completed' ? 'Pending' : 'Completed';

    try {
      const response = await fetch(`${API}/${task._id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status })
      });

      if (!response.ok) {
        throw new Error('Update failed');
      }

      await loadTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      await loadTasks();
    } catch (error) {
      alert(error.message);
    }
  };

  const completed = tasks.filter(
    task => task.status === 'Completed'
  ).length;

  const pending = tasks.filter(
    task => task.status === 'Pending'
  ).length;

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>TaskFlow</h1>
          <p>Manage your work, achieve your goals.</p>
        </div>
        <span className="header-icon">✓</span>
      </header>

      <main className="container">
        <h2>Dashboard</h2>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <strong>{tasks.length}</strong>
          </div>

          <div className="stat-card">
            <span>Pending</span>
            <strong>{pending}</strong>
          </div>

          <div className="stat-card">
            <span>Completed</span>
            <strong>{completed}</strong>
          </div>
        </section>

        <section className="panel">
          <h2>Add New Task</h2>

          <form onSubmit={addTask}>
            <input
              placeholder="Task title"
              value={title}
              onChange={e => setTitle(e.target.value)}
              required
            />

            <textarea
              placeholder="Task description"
              value={description}
              onChange={e => setDescription(e.target.value)}
            />

            <div className="form-row">
              <select
                value={priority}
                onChange={e => setPriority(e.target.value)}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>

              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? 'Adding...' : '+ Add Task'}
            </button>
          </form>
        </section>

        <section className="panel">
          <h2>My Tasks ({tasks.length})</h2>

          {tasks.length === 0 ? (
            <p className="empty">
              No tasks yet. Add your first task!
            </p>
          ) : (
            <div className="task-list">
              {tasks.map(task => (
                <article className="task" key={task._id}>
                  <div>
                    <h3>{task.title}</h3>

                    <p>{task.description}</p>

                    <small>
                      {task.priority} Priority
                      {task.dueDate &&
                        ` • Due: ${task.dueDate.slice(0, 10)}`}
                    </small>

                    <span
                      className={`status ${
                        task.status === 'Completed' ? 'done' : ''
                      }`}
                    >
                      {task.status}
                    </span>
                  </div>

                  <div className="actions">
                    <button onClick={() => updateStatus(task)}>
                      {task.status === 'Completed'
                        ? 'Undo'
                        : 'Complete'}
                    </button>

                    <button
                      className="delete"
                      onClick={() => deleteTask(task._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
