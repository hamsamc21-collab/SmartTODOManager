import React, { useState, useEffect, useRef } from 'react'
import TaskCard from '../components/TaskCard'
import Modal from '../components/Modal'
import Button from '../components/Button'

export default function AllTasks({ tasks, setTasks }) {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')
  const [category, setCategory] = useState('all')
  const [isOpen, setIsOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const titleRef = useRef(null)
  const [form, setForm] = useState({ title: '', notes: '', category: '', due: '' })

  const categories = ['Work', 'Personal', 'Shopping', 'Others']

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) titleRef.current?.focus()
  }, [isOpen])

  function resetForm() {
    setForm({ title: '', notes: '', category: '', due: '' })
    setEditing(null)
  }

  function openCreate() {
    resetForm()
    setIsOpen(true)
  }

  function handleSave(e) {
    e.preventDefault()

    if (!form.title.trim()) {
      alert('Title is required')
      return
    }

    if (editing) {
      // Editing existing task
      setTasks(prev => prev.map(t => (t.id === editing.id ? { ...t, ...form } : t)))
    } else {
      // Creating new task
      const newTask = { ...form, id: Date.now().toString(), completed: false }
      setTasks(prev => [newTask, ...prev])
    }

    setIsOpen(false)
    resetForm()
  }

  function handleToggle(id) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  function handleEdit(task) {
    setEditing(task)
    setForm({
      title: task.title,
      notes: task.notes || '',
      category: task.category || '',
      due: task.due || ''
    })
    setIsOpen(true)
  }

  function handleDelete(id) {
    if (window.confirm('Delete this task?')) {
      setTasks(prev => prev.filter(t => t.id !== id))
    }
  }

  // Apply filters
  const filtered = tasks.filter(t => {
    if (filter === 'completed' && !t.completed) return false
    if (filter === 'pending' && t.completed) return false
    if (category !== 'all' && t.category !== category) return false
    if (query && !t.title.toLowerCase().includes(query.toLowerCase())) return false
    return true
  })

  return (
    <section className="page">
      {/* Toolbar */}
      <div className="toolbar">
        <div className="left">
          <input
            type="text"
            placeholder="Search tasks..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
          <select value={category} onChange={e => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {categories.map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="right">
          <Button onClick={openCreate}>+ New Task</Button>
        </div>
      </div>

      {/* Task List */}
      <div className="task-list">
        {filtered.length === 0 ? (
          <div className="empty">No tasks — create one!</div>
        ) : (
          filtered.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      {/* Modal */}
      <Modal open={isOpen} onClose={() => setIsOpen(false)} title={editing ? 'Edit Task' : 'New Task'}>
        <form onSubmit={handleSave} className="task-form">
          <input
            ref={titleRef}
            value={form.title}
            onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
            placeholder="Title"
          />
          <textarea
            value={form.notes}
            onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
            placeholder="Notes (optional)"
          />
          <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
            <option value="">Select category</option>
            {categories.map(c => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={form.due}
            onChange={e => setForm(f => ({ ...f, due: e.target.value }))}
          />
          <div className="form-actions" style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
            <Button type="submit">Save</Button>
            <Button type="button" variant="ghost" onClick={() => { setIsOpen(false); resetForm() }}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  )
}
