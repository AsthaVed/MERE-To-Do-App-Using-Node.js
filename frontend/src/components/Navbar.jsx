import {Link} from 'react-router-dom'

export default function Navbar() {
    return(
        <nav className='w-full bg-black py-4 px-6 flex items-center justify-between'>
            <div className='text-white font-bold text-2xl'>To Do App</div>
            <div>
            <div>
                <ul className='flex gap-6 font-medium'>
                    <li>
                        <Link className='text-white' to="/">List</Link>
                    </li>
                    <li><Link className='text-white' to="/add">Add Task</Link></li>
                </ul>
            </div>
            </div>
        </nav>
    )
}