import React from 'react'
import TaskCard from '../components/TaskCard'


export default function Completed({ tasks, setTasks }) {
const completed = tasks.filter(t => t.completed)
function handleToggle(id) { setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))) }
function handleDelete(id) { if (confirm('Delete task?')) setTasks(prev => prev.filter(t => t.id !== id)) }


return (
<section className="page">
<h2>Completed Tasks</h2>
{completed.length === 0 ? <div className="empty">No completed tasks yet.</div> : (
<div className="task-list">{completed.map(t => <TaskCard key={t.id} task={t} onToggle={handleToggle} onEdit={()=>{}} onDelete={handleDelete} />)}</div>
)}
</section>
)
}
