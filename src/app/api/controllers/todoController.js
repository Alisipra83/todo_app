import dbConnect from "@/app/utils/db";

import { NextResponse } from "next/server";
import todo from "../models/todoModel";


export const addTodo=async (req)=>{
    const {title,desc}=await req.json()
    await dbConnect()

    const newTodo=await todo.create({title,desc})

    return NextResponse.json({message:"Todo Created Successfully...",newTodo})
    
     
}
export const getTodo=async (req)=>{
    await dbConnect()

    const get=await todo.find()

    return NextResponse.json({message:"All todos are here",get})
}