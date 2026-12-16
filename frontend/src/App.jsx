
import React, { useEffect, useState } from 'react';

const API = '/api';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadTasks() {
    try {
      const response = await fetch(`${API}/tasks`);
      if (!response.ok) throw new Error('Could not load tasks');
      setTasks(await response.json());
      setError('');
    } catch {
      setError('Backend se connect nahi ho pa raha. Docker services check karo.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function addTask(event) {
    event.preventDefault();

    if (!title.trim()) return;

    try {
      const response = await fetch(`${API}/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, priority })
      });

      if (!response.ok) {
        setError('Task add nahi hua.');
        return;
      }

      setTitle('');
      setDescription('');
      setPriority('Medium');
      await loadTasks();
    } catch {
      setError('Task create nahi ho paya.');
    }
  }

  async function updateStatus(task) {
    const statuses = ['Pending', 'In Progress', 'Completed'];
    const next = statuses[(statuses.indexOf(task.status) + 1) % statuses.length];

    await fetch(`${API}/tasks/${task.id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: next })
    });

    loadTasks();
  }

  async function deleteTask(id) {
    await fetch(`${API}/tasks/${id}`, { method: 'DELETE' });
    loadTasks();
  }

  const completed = tasks.filter(task => task.status === 'Completed').length;

  return (
    <main className="shell">
      <header className="hero">
        <div className="eyebrow">DEVOPS LEARNING PROJECT</div>
        <h1>CloudOps <span>Platform</span></h1>
        <p>A simple task board powered by React, Node.js and PostgreSQL.</p>
      </header>

      <section className="stats">
        <div className="stat"><small>TOTAL TASKS</small><strong>{tasks.length}</strong></div>
        <div className="stat"><small>COMPLETED</small><strong>{completed}</strong></div>
        <div className="stat"><small>REMAINING</small><strong>{tasks.length - completed}</strong></div>
      </section>

      <section className="panel">
        <h2>Create a task</h2>

        <form onSubmit={addTask}>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Task title"
            required
          />

          <input
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Short description (optional)"
          />

          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>

          <button type="submit">Add task</button>
        </form>
      </section>

      <section className="panel">
        <div className="list-heading">
          <h2>Your tasks</h2>
          <button className="secondary" onClick={loadTasks}>Refresh</button>
        </div>

        {error && <p className="error">{error}</p>}

        {loading ? (
          <p className="muted">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="muted">No tasks yet. Add your first task above.</p>
        ) : (
          <div className="tasks">
            {tasks.map(task => (
              <article className="task" key={task.id}>
                <div>
                  <strong>{task.title}</strong>
                  <p>{task.description}</p>
                  <span className={`priority ${task.priority?.toLowerCase() || 'medium'}`}>
                    {task.priority || 'Medium'} Priority
                  </span>
                </div>

                <div className="actions">
                  <button className="status" onClick={() => updateStatus(task)}>
                    {task.status}
                  </button>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task.id)}
                    aria-label="Delete task"
                  >
                    ×
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="hint">
          Tip: click a status to cycle through Pending → In Progress → Completed.
        </p>
      </section>

      <footer>CloudOps Platform · Local development starter</footer>
    </main>
  );
}
