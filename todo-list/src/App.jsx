import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Structure from './components/Structure'

function App() {
  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])

  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleAdd = () => {
    if (todo.trim() === "") return
    setTodos([...todos, { todo, isCompleted: false }])
    setTodo("")
  }

  const handleDelete = (index) => {
    setTodos(todos.filter((_, i) => i !== index))
  }

  const handleEdit = (index) => {
    const newTodo = prompt("Edit your goal:", todos[index].todo)
    if (newTodo !== null && newTodo.trim() !== "") {
      const updatedTodos = [...todos]
      updatedTodos[index].todo = newTodo
      setTodos(updatedTodos)
    }
  }

  return (
    <>
      <Navbar />
      <Structure 
        todo={todo}
        todos={todos}
        handleChange={handleChange}
        handleAdd={handleAdd}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </>
  )
}

export default App
