import express from "express"
import { login, logOut, signUp } from "../controllers/auth.controllers.js"

const authRouter = express.Router()

authRouter.post("/signup",signUp) //frontend se req
authRouter.post("/login",login) //frontend se req
authRouter.get("/logout",logOut) // frontend se koi req nhi le rhe


export  default authRouter