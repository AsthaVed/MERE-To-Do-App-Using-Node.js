import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import {Routes, Route} from 'react-router-dom'
import AddTask from './components/AddTask'
import TaskLists from './components/TaskLists'
import UpdateTask from './components/UpdateTask'
import SignUp from './components/SignUp'
import Login from './components/Login'
import Protected from './components/Protected'

function App() {
  const [count, setCount] = useState(0)
  const [login, setLogin] = useState(() => !!localStorage.getItem("login"));

  return (
    <>
    <Navbar  login={login} setLogin={setLogin} />
    <Routes>
      <Route path='/' element={<Protected><TaskLists /></Protected>} />
      <Route path='/add' element={<Protected><AddTask /></Protected>} />
      <Route path='/update/:id' element={<Protected><UpdateTask /></Protected>} />
      <Route path='/signup' element={<SignUp setLogin={setLogin} />} />
      <Route path='/login' element={<Login setLogin={setLogin} />} />
    </Routes>
    </>
  )
}

export default App
