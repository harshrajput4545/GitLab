
CREATE TABLE IF NOT EXISTS tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT DEFAULT '',
  status VARCHAR(20) NOT NULL DEFAULT 'Pending',
  priority VARCHAR(20) NOT NULL DEFAULT 'Medium',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO tasks (title, description, status, priority)
VALUES
  (
    'Explore the project',
    'Understand the React, Node.js and PostgreSQL flow.',
    'In Progress',
    'High'
  ),
  (
    'Build the CI pipeline',
    'Add build, test and security scanning stages.',
    'Pending',
    'Medium'
  )
ON CONFLICT DO NOTHING;
