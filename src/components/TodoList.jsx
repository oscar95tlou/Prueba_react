import React, { useState } from 'react'

export default function TodoList() {
  const [items, setItems] = useState(['Aprender React', 'Probar Vite'])
  const [text, setText] = useState('')

  function add() {
    if (!text.trim()) return
    setItems(i => [...i, text.trim()])
    setText('')
  }

  return (
    <div className="todolist">
      <h2>Todos</h2>
      <ul>
        {items.map((it, idx) => (
          <li key={idx}>{it}</li>
        ))}
      </ul>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Nueva tarea" />
      <button onClick={add}>Añadir</button>
    </div>
  )
}
