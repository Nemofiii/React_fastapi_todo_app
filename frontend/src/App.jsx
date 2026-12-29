import { useEffect, useMemo, useState } from "react";
import axios from "axios";

// const API_URL = "http://127.0.0.1:8000";
const API_URL = "/api";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
  let ignore = false;

  async function fetchTodos() {
    try {
      const response = await fetch(`${API_URL}/todos`);

      if (!response.ok) {
        throw new Error("Failed to fetch todos");
      }

      const data = await response.json();

      if (!ignore) {
        setTodos(data);
      }
    } catch (error) {
      console.error("Error loading todos:", error);
    } finally {
      if (!ignore) {
        setLoading(false);
      }
    }
  }

  fetchTodos();

  return () => {
    ignore = true;
  };
}, []);

  async function addTodo(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    if (!cleanTitle) return;

    try {
      const response = await axios.post(`${API_URL}/todos`, { title: cleanTitle });
      setTodos((current) => [response.data, ...current]);
      setTitle("");
      setError("");
    } catch {
      setError("Could not add the todo. Please try again.");
    }
  }

  async function toggleTodo(todo) {
    try {
      const response = await axios.patch(`${API_URL}/todos/${todo.id}`, {
        completed: !todo.completed
      });
      setTodos((current) =>
        current.map((item) => item.id === todo.id ? response.data : item)
      );
    } catch {
      setError("Could not update the todo.");
    }
  }

  async function deleteTodo(id) {
    try {
      await axios.delete(`${API_URL}/todos/${id}`);
      setTodos((current) => current.filter((todo) => todo.id !== id));
    } catch {
      setError("Could not delete the todo.");
    }
  }

  const visibleTodos = useMemo(() => {
    if (filter === "active") return todos.filter((todo) => !todo.completed);
    if (filter === "completed") return todos.filter((todo) => todo.completed);
    return todos;
  }, [todos, filter]);

  const remaining = todos.filter((todo) => !todo.completed).length;

  return (
    <main className="page">
      <section className="todo-card">
        <header className="header">
          <div>
            <p className="eyebrow">YOUR DAY, ORGANIZED</p>
            <h1>My Todo List</h1>
            <p className="subtitle">Small steps make big progress.</p>
          </div>
          <div className="count">{remaining}<span> left</span></div>
        </header>

        <form className="add-form" onSubmit={addTodo}>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="What needs to get done?"
            maxLength={200}
            aria-label="New todo"
          />
          <button type="submit" disabled={!title.trim()}>Add task</button>
        </form>

        {error && <div className="error">{error}</div>}

        <nav className="filters" aria-label="Filter todos">
          {["all", "active", "completed"].map((item) => (
            <button
              key={item}
              type="button"
              className={filter === item ? "filter active-filter" : "filter"}
              onClick={() => setFilter(item)}
            >
              {item[0].toUpperCase() + item.slice(1)}
            </button>
          ))}
        </nav>

        {loading ? (
          <p className="empty">Loading your tasks...</p>
        ) : visibleTodos.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">✓</div>
            <p>{todos.length === 0 ? "Your list is clear." : "No tasks in this filter."}</p>
            <span>Add a task to get started.</span>
          </div>
        ) : (
          <ul className="todo-list">
            {visibleTodos.map((todo) => (
              <li className="todo-item" key={todo.id}>
                <label className="todo-label">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo)}
                  />
                  <span className={todo.completed ? "todo-title completed" : "todo-title"}>
                    {todo.title}
                  </span>
                </label>
                <button
                  type="button"
                  className="delete-button"
                  onClick={() => deleteTodo(todo.id)}
                  aria-label={`Delete ${todo.title}`}
                  title="Delete task"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer className="footer">
          <span>{remaining} task{remaining === 1 ? "" : "s"} remaining</span>
          <span>React + FastAPI</span>
        </footer>
      </section>
    </main>
  );
}
