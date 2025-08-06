"use client";
import React, { useEffect, useState } from "react";
import { MdDelete } from "react-icons/md";
import { BsFillPencilFill } from "react-icons/bs";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";


const Main = () => {
  const router = useRouter();
  const [todo, setTodo] = useState([])
  const handleAdd = () => {
    router.push("/add");
  };
  const handleUpdate = async(id) => {
    
    // router.push(`/update/${id}`);
    router.push(`/update?id=${id}`);

    
  };
const handleDelete=async (id)=>{
   try {
    await axios.delete(`/api/todo/${id}`);
    setTodo(prev=>prev.filter(task=>task._id!==id))
    toast.success("Todo Removed")
   } catch (error) {
    console.log("Something Went Wrong...")
    toast.error("Unable to remove todo")
   }
}
  useEffect(() => {
    const getTodos = async () => {
      const fetchedTodo = await axios.get("/api/todo", {
        headers: {
          
          "Content-Type": "application/json"
        },
      });
      
      setTodo(fetchedTodo.data.get)
      
    };
    getTodos()
  }, []);

  return (
    <>
     <Toaster position="top-center" reverseOrder={false} />
     <Navbar/>
     <div className="flex justify-center mt-10 px-2">
  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 shadow-lg w-full max-w-2xl">
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-violet-500 p-2 mb-4">
      <h1 className="text-2xl sm:text-3xl font-bold mb-2 sm:mb-0">Todo List</h1>
      <button
        className="bg-orange-300 px-4 py-2 rounded-2xl text-white font-medium"
        onClick={handleAdd}
      >
        Add New
      </button>
    </div>


          {todo && todo.map((task)=>{
            return(
                <div className="m-2 p-4 flex justify-between border-b border-violet-500 rounded-4xl" key={task._id}>
            <div>
              <h1>{task.title}</h1>
              <h1>{task.desc}</h1>
            </div>
            <div className="flex items-center">
              <MdDelete size={23} color="red" className="m-2 cursor-pointer" onClick={() => handleDelete(task._id)} />
              <BsFillPencilFill
                size={18}
                className="m-2 cursor-pointer"
                onClick={()=>handleUpdate(task._id)}
              />
            </div>
          </div>
            )
          })}
        </div>
      </div>
    </>
  );
};

export default Main;
