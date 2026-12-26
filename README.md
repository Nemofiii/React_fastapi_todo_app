# React + FastAPI Todo App

A simple full-stack Todo application:
- React + Vite frontend
- FastAPI backend
- SQLite database (created automatically)
- Create, list, complete/uncomplete, and delete todos

## Requirements
- Python 3.10+
- Node.js 18+

## 1. Run the backend

Open a terminal:

```bash
cd backend
python -m venv venv
```

Activate the virtual environment:

**Windows**
```bash
venv\Scripts\activate
```

**macOS/Linux**
```bash
source venv/bin/activate
```

Install dependencies and start FastAPI:

```bash
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend: http://127.0.0.1:8000  
Swagger API docs: http://127.0.0.1:8000/docs

## 2. Run the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173).

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/todos` | Get all todos |
| POST | `/todos` | Create a todo |
| PATCH | `/todos/{todo_id}` | Update a todo's title/completion |
| DELETE | `/todos/{todo_id}` | Delete a todo |

The SQLite database file (`todos.db`) is created in the backend folder on first run.
