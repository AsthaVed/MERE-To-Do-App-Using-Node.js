import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import {Routes, Route} from 'react-router-dom'
import AddTask from './components/AddTask'
import TaskLists from './components/TaskLists'
import UpdateTask from './components/UpdateTask'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar />
    <Routes>
      <Route path='/' element={<TaskLists />} />
      <Route path='/add' element={<AddTask />} />
      <Route path='/update/:id' element={<UpdateTask />} />
    </Routes>
    </>
  )
}

export default App
