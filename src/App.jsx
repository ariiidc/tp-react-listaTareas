import { useState } from 'react'
import InputTareas from './Components/InputTareas'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <h1 className='text-center text-body'>Bienvenido</h1>
     <h2 className='text-center text-body'>ingresa tus tareas</h2>
     <InputTareas></InputTareas>
    </>
  )
}

export default App
