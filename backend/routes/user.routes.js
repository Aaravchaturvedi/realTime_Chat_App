import express from "express"
import { getCurrentUser } from "../controllers/user.controllers.js"
import isAuth from "../middlewares/isAuth.js"


const userRouter = express.Router()


userRouter.get("/current",isAuth , getCurrentUser) // frontend se koi req nhi le rhe


export  default userRouter