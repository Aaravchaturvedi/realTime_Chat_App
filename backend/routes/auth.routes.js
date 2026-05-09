import express from "express"
import { login, logOut, signUp,sendOTP,verifyOTP } from "../controllers/auth.controllers.js"

const authRouter = express.Router()

authRouter.post("/send-otp", sendOTP)
authRouter.post("/verify-otp", verifyOTP)
authRouter.post("/signup",signUp) //frontend se req
authRouter.post("/login",login) //frontend se req
authRouter.get("/logout",logOut) // frontend se koi req nhi le rhe



export  default authRouter