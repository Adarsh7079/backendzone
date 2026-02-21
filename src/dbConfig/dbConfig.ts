import mongoose from "mongoose";
 
export const connectDB=async()=>{
    try{
        mongoose.connect(process.env.mongo_url!);
        const connection=mongoose.connection;
        connection.on("connected",()=>{
            console.log("MongoDB connected successfully");
        });
        connection.on("error",(err)=>{
            console.log("MongoDB connection error:", err);
            process.exit();
        })
    }catch(err){
        console.log("Error in DB connection", err);
    }
}