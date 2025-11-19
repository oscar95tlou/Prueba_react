import React from 'react'
import Header from './components/Header'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import './App.css'

export default function App() {
  return (
    <div className="app">
      <Header title="Prueba React Vite" />
      <main>
        <Counter />
        <TodoList />
      </main>
    </div>
  )
}
