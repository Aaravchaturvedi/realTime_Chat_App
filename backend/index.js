import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db.js" //db.js likhna 
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
dotenv.config()

const port = process.env.PORT || 5000

const app = express()

// server
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(express.json()) // ye middleware hume lagana pdta hai agr hum body se data le rhe hai to (req.body likha hai signup part me)
app.use(cookieParser()) // ye bhi
app.use("/api/auth",authRouter)


//porject is local host port pe dikhega
app.listen(port,()=>{
    connectDb()
    console.log("server started")
})