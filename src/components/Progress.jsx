import React from 'react'


export default function Progress({ total, completed }) {
const pct = total === 0 ? 0 : Math.round((completed / total) * 100)
return (
<div className="progress-wrap">
<div className="progress-bar" style={{ width: pct + '%' }} />
<div className="progress-text">{pct}%</div>
</div>
)
}