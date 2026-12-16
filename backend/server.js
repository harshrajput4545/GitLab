
const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 5000;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || 'cloudops_db',
  user: process.env.DB_USER || 'cloudops_user',
  password: process.env.DB_PASSWORD || 'local_dev_password'
});

app.use(cors());
app.use(express.json());

const validPriorities = ['Low', 'Medium', 'High'];

app.get('/health', async (_req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({
      status: 'healthy',
      service: 'cloudops-backend',
      database: 'connected'
    });
  } catch (error) {
    res.status(503).json({
      status: 'unhealthy',
      database: 'disconnected',
      error: error.message
    });
  }
});

app.get('/api/tasks', async (_req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM tasks ORDER BY id DESC'
    );
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({
      error: 'Unable to fetch tasks',
      detail: error.message
    });
  }
});

// Create task with priority
app.post('/api/tasks', async (req, res) => {
  const {
    title,
    description = '',
    priority = 'Medium'
  } = req.body;

  if (!title || !title.trim()) {
    return res.status(400).json({
      error: 'Task title is required'
    });
  }

  if (!validPriorities.includes(priority)) {
    return res.status(400).json({
      error: 'Invalid task priority'
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO tasks (title, description, priority)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [title.trim(), description, priority]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      error: 'Unable to create task',
      detail: error.message
    });
  }
});

// Update task status
app.patch('/api/tasks/:id/status', async (req, res) => {
  const { status } = req.body;

  if (!['Pending', 'In Progress', 'Completed'].includes(status)) {
    return res.status(400).json({
      error: 'Invalid task status'
    });
  }

  try {
    const result = await pool.query(
      'UPDATE tasks SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );

    if (!result.rowCount) {
      return res.status(404).json({
        error: 'Task not found'
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    res.status(500).json({
      error: 'Unable to update task',
      detail: error.message
    });
  }
});

// Delete task
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const result = await pool.query(
      'DELETE FROM tasks WHERE id = $1 RETURNING id',
      [req.params.id]
    );

    if (!result.rowCount) {
      return res.status(404).json({
        error: 'Task not found'
      });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({
      error: 'Unable to delete task',
      detail: error.message
    });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`CloudOps API listening on ${port}`);
});
