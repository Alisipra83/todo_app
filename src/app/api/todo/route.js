import { NextResponse } from "next/server"

import { addTodo, getTodo } from "../controllers/todoController"


///add todo route
export async function POST(req){
    try {
        return await addTodo(req); // ✅ await and return the response

    } catch (error) {
        return NextResponse.json({message:"Something Went Wrong..."})
    }
}

/////get todo route

export async function GET(req){
    try {
        return await getTodo(req)
    } catch (error) {
        console.log("Something is Wrong",error)
    }
}