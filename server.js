const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-memory todo storage (for demo - can be replaced with database)
let todos = [
  { id: 1, title: 'Welcome to your todo list!', completed: false, createdAt: new Date().toISOString(), priority: 'medium', category: 'personal', dueDate: '' },
  { id: 2, title: 'Click the checkbox to complete a task', completed: true, createdAt: new Date().toISOString(), priority: 'low', category: 'work', dueDate: '' },
  { id: 3, title: 'Add new tasks using the input above', completed: false, createdAt: new Date().toISOString(), priority: 'high', category: 'personal', dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0] }
];

let nextId = 4;

// Categories
const categories = ['work', 'personal', 'shopping', 'health', 'other'];
const priorities = ['low', 'medium', 'high'];

// GET all todos
app.get('/api/todos', (req, res) => {
  res.json(todos);
});

// POST - Create new todo
app.post('/api/todos', (req, res) => {
  const { title, priority, category, dueDate } = req.body;
  if (!title || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }
  
  const validPriority = priorities.includes(priority) ? priority : 'medium';
  const validCategory = categories.includes(category) ? category : 'personal';
  
  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed: false,
    createdAt: new Date().toISOString(),
    priority: validPriority,
    category: validCategory,
    dueDate: dueDate || ''
  };
  
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PUT - Update todo
app.put('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  const { title, completed, priority, category, dueDate } = req.body;
  if (title !== undefined) todo.title = title;
  if (completed !== undefined) todo.completed = completed;
  if (priority !== undefined && priorities.includes(priority)) todo.priority = priority;
  if (category !== undefined && categories.includes(category)) todo.category = category;
  if (dueDate !== undefined) todo.dueDate = dueDate;
  
  res.json(todo);
});

// PATCH - Toggle todo completion
app.patch('/api/todos/:id/toggle', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  
  if (!todo) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  todo.completed = !todo.completed;
  res.json(todo);
});

// DELETE - Remove todo
app.delete('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  
  if (index === -1) {
    return res.status(404).json({ error: 'Todo not found' });
  }
  
  const deleted = todos.splice(index, 1)[0];
  res.json({ message: 'Todo deleted', todo: deleted });
});

// DELETE - Clear all completed
app.delete('/api/todos/clear/completed', (req, res) => {
  const initialLength = todos.length;
  todos = todos.filter(t => !t.completed);
  res.json({ message: `Cleared ${initialLength - todos.length} completed todos` });
});

// GET - Get categories and priorities
app.get('/api/meta', (req, res) => {
  res.json({ categories, priorities });
});

// Serve frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});