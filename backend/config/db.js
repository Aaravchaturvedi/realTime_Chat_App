import mongoose from "mongoose";
const connectDb = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URL) //connecting mongo db
        console.log("db connected")
    } catch (error) {
        console.log("db error:", error.message)
    }
}

export default connectDb