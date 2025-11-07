import React from 'react'
import { useState, useEffect } from 'react'
import axios from "axios"
import { Navigate, useNavigate, useParams } from 'react-router-dom'

function UpdateTask() {
    const [form, setForm] = useState({ title: "", description: ""})
    const navigate = useNavigate();
    const {id} = useParams();
    const API_URL = import.meta.env.VITE_REACT_APP_API_URL;
    console.log("API URL:", import.meta.env.VITE_REACT_APP_API_URL);

    useEffect(()=>{
        const fetchTask = async (id) => {
        try{
            const res = await axios.get(`${API_URL}/task/${id}`, {withCredentials: 'include'});
            console.log(res.data)
            setForm(res.data)
        }catch(err){
            console.log("Error:", err.response?.data || err.message);
        }
    }

      if (id) fetchTask(id);
    }, [id])

    
    const handleChange = async (e) => {
        const {name, value} = e.target;
        setForm((prev) => ({...prev, [name]: value}))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        const API_URL = 'http://localhost:5000';
        try{
        const res = await axios.put(`${API_URL}/update-task/${id}`, form, {withCredentials: 'include'});
        console.log("Task Added", res.data)
        if(res.data.success){
            alert(res.data.msg)
            navigate("/")
        }else{
            alert("Try after sometime!")
            navigate("/")
        }
        
        }catch(err){
            console.log("Error:", err.response?.data || err.message);
        }

    }

    const updateCancel = () => {
        navigate("/")
    }
  return (
    <>
     <div className='max-w-xl mt-16 m-auto p-8 bg-white shadow-lg rounded-2xl'>
        <form className='space-y-5' onSubmit={handleSubmit}>
            <div className="flex justify-center">
                <h1 className='text-3xl font-bold'>Update Task</h1>
            </div>
            
            <div>
                <label className='block mb-1 font-medium'>Title:</label>
                <input className='w-full rounded-lg border focus:ring-2 py-2 px-4 outline-none focus:ring-blue-2' name='title' type="text" placeholder='Enter task title' value={form.title} onChange={handleChange} />
            </div>
            <div>
                <label className='block mb-1 font-medium'>Description:</label>
                <textarea className='w-full rounded-lg border py-2 px-4 outline-none focus:ring-2 focus:ring-blue-2' name='description' type="text" placeholder='Enter task description' value={form.description} onChange={handleChange} rows="4"></textarea>
            </div>
            <div className="flex justify-center gap-8">
            <button type='submit' className='w-full bg-blue-600 hover:bg-blue-700 font-medium py-3 px-6 rounded-lg text-white'>Update</button>
            <button type='button' onClick={updateCancel} className='w-full bg-red-600 hover:bg-red-700 font-medium py-3 px-6 rounded-lg text-white'>Cancel</button>
            </div>
        </form>
     </div> 
    </>
  )
}

export default UpdateTask
