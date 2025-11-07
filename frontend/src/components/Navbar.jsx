import { useEffect } from 'react';
import { useState } from 'react'
import {Link, Navigate} from 'react-router-dom'

export default function Navbar() {
    const [login, setLogin] = useState(false);

    useEffect(() => {
        if(localStorage.getItem('login')){
            setLogin(true)
        }
    }, [])
    console.log("loginn", login)

    const handleLogout = () => {
        localStorage.removeItem('login')
        return <Navigate to="/login" replace />
    }
    return(
        <nav className='w-full bg-black py-4 px-6 flex items-center justify-between'>
            <div className='text-white font-bold text-2xl'>To Do App</div>
            <div>
            <div>
                <ul className='flex gap-6 font-medium'>
                    {login ? <><li>
                        <Link className='text-white' to="/">List</Link>
                    </li>
                    <li><Link className='text-white' to="/add">Add Task</Link></li>
                    <li><button onClick={handleLogout} className='text-white' >Logout</button></li></>: <>
                    <li>
                        <Link className='text-white' to="/login">Login</Link>
                    </li>
                    <li><Link className='text-white' to="/signup">Signup</Link></li></>}
                </ul>
            </div>
            </div>
        </nav>
    )
}