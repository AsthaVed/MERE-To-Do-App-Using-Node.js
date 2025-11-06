import axios from 'axios';
import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import { Link } from 'react-router-dom';

function TaskLists() {
    const [taskData, setTaskData] = useState([]);
    const API_URL = import.meta.env.VITE_REACT_APP_API_URL;
    console.log("API URL:", import.meta.env.VITE_REACT_APP_API_URL);

    useEffect(() => {
        fetchTasks();
    }, [])

    const fetchTasks = async () => {
        try{
            let res = await axios.get(`${API_URL}/tasks`);
            setTaskData(res.data)
            console.log(res.data)
        }catch(err){
             console.log("Error:", err.response?.data || err.message);
        }
    }

    const handleDelete = async (id) => {
        try{
            const res = await axios.delete(`${API_URL}/delete/${id}`);
            console.log("delete", res);
            fetchTasks()
        }catch(err){
            console.log("Error:", err.response?.data || err.message);
        }
    }
  return (
    <>
      <div className='flex justify-center items-center'><h1 className='text-3xl font-bold mt-12'>To Do List</h1></div>
      <div className='grid grid-cols-12 p-6 gap-4'>
        {/* static row */}
        <div className='col-span-1 rounded border p-4 font-bold'>S.No.</div>
        <div className='col-span-4 rounded border p-4 font-bold'>Title</div>
        <div className='col-span-5 rounded border p-4 font-bold'>Description</div>
        <div className='col-span-2 rounded border p-4 font-bold'>Action</div>

        {taskData && taskData.map((task, index) => (
        <div key={task._id || index} className="contents">
        <div className='col-span-1 bg-gray-100 rounded border p-4'>{index+1}</div>
        <div className='col-span-4 bg-gray-100 rounded border p-4'>{task.title}</div>
        <div className='col-span-5 bg-gray-100 rounded border p-4'>{task.description}</div>
        <div className='col-span-2 rounded border flex justify-center items-center gap-3'><button className='bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded' onClick={() => handleDelete(task._id)}>Delete</button><Link to={`update/${task._id}`} className='bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded'>Update</Link></div>
        </div>
    ))}
      </div>
    </>
  )
}

export default TaskLists
