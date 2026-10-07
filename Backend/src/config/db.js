import mongoose from "mongoose";

const connectDB=async()=>{
    try {
      const conn=await mongoose.connect(process.env.MONGO_URI)
        console.log("mongodb connect succesfully")
        
    } catch (error) {
        console.error("not cconnect servver to mongodb",error)
        process.exit(1)
    } 
}

export default connectDB