import mongoose from "mongoose";

const todoSchema=new mongoose.Schema({
    title:{
        type:String
    },
    desc:{
        type:String
    }

},{timestamps:true})

const todo=mongoose.models.todo|| mongoose.model("todo",todoSchema)
export default todo;