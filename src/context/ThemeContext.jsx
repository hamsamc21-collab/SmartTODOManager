import React, { createContext, useState, useEffect } from 'react'


export const ThemeContext = createContext()


export function ThemeProvider({ children }) {
const [theme, setTheme] = useState(() => localStorage.getItem('smart-todo-theme') || 'light')


useEffect(() => {
localStorage.setItem('smart-todo-theme', theme)
document.documentElement.setAttribute('data-theme', theme)
}, [theme])


const toggleTheme = () => setTheme(t => (t === 'light' ? 'dark' : 'light'))


return (
<ThemeContext.Provider value={{ theme, toggleTheme }}>
{children}
</ThemeContext.Provider>
)
}