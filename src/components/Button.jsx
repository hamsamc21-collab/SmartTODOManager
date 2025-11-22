import React from 'react'
import clsx from 'clsx'


export default function Button({ children, onClick, variant = 'primary', size = 'md', ...rest }) {
return (
<button
onClick={onClick}
className={clsx('btn', `btn-${variant}`, `btn-${size}`)}
{...rest}
>
{children}
</button>
)
}