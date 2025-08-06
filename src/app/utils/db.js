import mongoose from "mongoose";

const dbConnect=()=>{
try {
    mongoose.connect("mongodb+srv://aliijazsipra786:0h19rJtMlcUun6TA@nextjs.av2kzbb.mongodb.net/",{dbName:"myTodos"})
    console.log("DB Connected...")
} catch (error) {
    console.log("Error Occured",error)
}
} 

export default dbConnect;