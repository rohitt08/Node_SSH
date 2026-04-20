# Todo List Application

A modern todo list application built with Node.js, Express, and vanilla JavaScript.

## Features

- ✅ **Create** - Add new tasks
- ✅ **Read** - View all tasks
- ✅ **Update** - Edit task titles, toggle completion
- ✅ **Delete** - Remove individual tasks or clear all completed
- ✅ **Modern UI** - Clean, responsive design with smooth animations

## Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: Vanilla HTML/CSS/JS
- **API**: RESTful JSON API

## Getting Started

```bash
# Install dependencies
npm install

# Start the server
npm start
```

Open http://localhost:3000 in your browser.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/:id` | Update todo |
| PATCH | `/api/todos/:id/toggle` | Toggle completion |
| DELETE | `/api/todos/:id` | Delete todo |
| DELETE | `/api/todos/clear/completed` | Clear completed |

## Project Structure

```
SSH_Key/
├── package.json
├── server.js
└── public/
    └── index.html
```