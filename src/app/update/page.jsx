"use client"
import axios from 'axios'
import { useRouter, useSearchParams } from 'next/navigation'

import React, { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast'

const page = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  
  const router=useRouter()
  const  [formData, setFormData] = useState({
    title:"",
    desc:""
  })

  const handleChange=(e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }
   
    const updateTodo = async () => {
      if (!formData.title || !formData.desc) {
        toast.error("Please fill out all fields");
        return;
      }
    
      try {
        const update = await axios.put(`/api/todo/${id}`, formData, {
          headers: {
            "Content-Type": "application/json"
          }
        });
    
        toast.success("Todo Updated");
        setFormData({ title: "", desc: "" });
        router.push("/")
      } catch (error) {
        console.error("Error saving todo:", error);
        toast.error("Failed to create Todo");
      }
    
    
   }
   const handleSubmit=(e)=>{
    e.preventDefault()
    
    updateTodo();
   }

  return (
    <>
    <form onSubmit={handleSubmit}>
  <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-200 to-purple-300">
  <div className="backdrop-blur-md bg-white/20 border border-white/30 shadow-xl rounded-xl p-6 w-11/12 sm:w-3/4 md:w-2/3 lg:w-1/3 text-center">
    <h1 className="text-2xl font-bold mb-6 text-gray-600">Update Todo</h1>
    
    <input
      type="text"
      name='title'
      value={formData.title}
      onChange={handleChange}
      placeholder="Title"
      className="border-b border-white/60 bg-transparent text-gray-600 placeholder-white w-full mb-4 px-2 py-2 focus:outline-none"
    />
    
    <input
      type="text"
      name='desc'
      onChange={handleChange}
      value={formData.desc}
      placeholder="Description"
      className="border-b border-white/60 bg-transparent text-gray-600 placeholder-white w-full px-2 py-2 focus:outline-none"
    />
    <button className='block mx-auto bg-orange-300 text-white py-2  cursor-pointer  px-6 m-2 rounded-2xl'>Update</button>
  </div>
</div>
</form>

    </>
  )
}

export default page