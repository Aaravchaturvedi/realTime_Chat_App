import dotenv from "dotenv"
dotenv.config()

import express from "express"
import connectDb from "./config/db.js" //db.js likhna 
import authRouter from "./routes/auth.routes.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import messageRouter from "./routes/message.routes.js"
import { app, server } from "./socket/socket.js"

const port = process.env.PORT || 5000


// server
app.use(cors({
    origin:"https://realtime-chat-app-spn1.onrender.com",
    credentials:true
}))
app.use(express.json()) // ye middleware hume lagana pdta hai agr hum body se data le rhe hai to (req.body likha hai signup part me)
app.use(cookieParser()) // ye bhi
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/message",messageRouter)


//porject is local host port pe dikhega
server.listen(port,()=>{
    connectDb()
    console.log("server started")
})
