import React, { Suspense, lazy, useState, useEffect, useContext } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import AllTasks from './pages/AllTasks'
import Completed from './pages/Completed'
import Progress from './components/Progress'
import { ThemeContext } from './context/ThemeContext'

// Lazy load About page
const LazyAbout = lazy(() => import('./pages/About'))

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('smart-todo-tasks') || '[]')
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('smart-todo-tasks', JSON.stringify(tasks))
  }, [tasks])

  const completedCount = tasks.filter(t => t.completed).length
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1>Smart To-Do Manager</h1>
        <nav className="nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            All
          </NavLink>
          <NavLink
            to="/completed"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            Completed
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            About
          </NavLink>
        </nav>
      </header>

      {/* Main content */}
      <main className="container">
        <Progress total={tasks.length} completed={completedCount} />

        <Routes>
          <Route
            path="/"
            element={<AllTasks tasks={tasks} setTasks={setTasks} />}
          />
          <Route
            path="/completed"
            element={<Completed tasks={tasks} setTasks={setTasks} />}
          />
          <Route
            path="/about"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <LazyAbout />
              </Suspense>
            }
          />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="footer">
        <button onClick={toggleTheme} className="btn btn-ghost">
          Toggle {theme === 'light' ? 'Dark' : 'Light'}
        </button>
      </footer>
    </div>
  )
}
