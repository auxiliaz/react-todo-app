import type { FormEvent } from 'react'
import { useEffect, useMemo, useState } from 'react'
import './App.css'

type Todo = {
  id: string
  text: string
  done: boolean
  createdAt: string
}

const STORAGE_KEY = 'todo-list-app:data'

const createTodo = (text: string): Todo => ({
  id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
  text,
  done: false,
  createdAt: new Date().toISOString()
})

function App() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [draft, setDraft] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return
      const parsed: Todo[] = JSON.parse(raw)
      setTodos(parsed)
    } catch {
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const stats = useMemo(() => {
    const active = todos.filter((todo) => !todo.done).length
    return {
      active,
      completed: todos.length - active
    }
  }, [todos])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setTodos((current) => [createTodo(text), ...current])
    setDraft('')
  }

  const toggleTodo = (id: string) => {
    setTodos((current) =>
      current.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos((current) => current.filter((todo) => todo.id !== id))
  }

  return (
    <main className="app">
      <section className="todo-panel">
        <header className="todo-header">
          <p className="eyebrow">Productive Monday</p>
          <h1>To Do List</h1>
          <p className="subtitle">
            Organize your ideas, assignments, and daily goals in one organized and easy-to-use workspace.
          </p>
          <div className="todo-stats">
            <div>
              <span className="stat-label">Active</span>
              <strong>{stats.active}</strong>
            </div>
            <div>
              <span className="stat-label">Done</span>
              <strong>{stats.completed}</strong>
            </div>
            <div>
              <span className="stat-label">Total</span>
              <strong>{todos.length}</strong>
            </div>
          </div>
        </header>

        <form className="todo-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Write a new todo..."
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit">Add</button>
        </form>

        <ul className="todo-list">
          {todos.length === 0 ? (
            <li className="todo-empty">
              No todos yet. Start by writing a small task.
            </li>
          ) : (
            todos.map((todo) => (
              <li key={todo.id} className="todo-item">
                <label className="todo-label">
                  <input
                    type="checkbox"
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span>{todo.text}</span>
                </label>
                <button
                  type="button"
                  aria-label={`Delete ${todo.text}`}
                  onClick={() => deleteTodo(todo.id)}
                >
                  ✕
                </button>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  )
}

export default App
