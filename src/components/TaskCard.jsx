import React from 'react'


export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
return (
<article className={"task-card " + (task.completed ? 'completed' : '')}>
<div className="task-main">
<input
type="checkbox"
checked={task.completed}
onChange={() => onToggle(task.id)}
aria-label="Mark complete"
/>
<div className="task-info">
<h4 className="task-title">{task.title}</h4>
{task.notes && <p className="task-notes">{task.notes}</p>}
<div className="task-meta">
<span className="category">{task.category}</span>
<span className="due">{task.due ? new Date(task.due).toLocaleDateString() : ''}</span>
</div>
</div>
</div>


<div className="task-actions">
<button className="link" onClick={() => onEdit(task)}>Edit</button>
<button className="link danger" onClick={() => onDelete(task.id)}>Delete</button>
</div>
</article>
)
}