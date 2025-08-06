import dbConnect from "@/app/utils/db";
import todo from "../../models/todoModel";
import { NextResponse } from "next/server";

// delete todo route
export async function DELETE(req,{params}){
    const id=await params.id;

    try {
        await dbConnect()

        const del =await todo.findByIdAndDelete(id);
        if(!del) return NextResponse.json({message:"No Such Todo Exist",del})
        console.log(del)
        return NextResponse.json({message:"Todo Deleted Successfully"})
    } catch (error) {
        return NextResponse.json({message:"Something went Wrong.."})        
    }

}

///update todo

export async function PUT(req,{params}){
    const id= params.id;
    const {title,desc}=await req.json()
    try {
        const updated=await todo.findByIdAndUpdate(id,{title,desc})
        if(!updated) return NextResponse.json({message:"NO Todo exists..."})

        return NextResponse.json({message:"Todo updated successfully"})

    } catch (error) {
        return NextResponse.json({message:"Something Went Wrong"})
    }
}