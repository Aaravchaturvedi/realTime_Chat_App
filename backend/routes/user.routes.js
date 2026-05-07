import express from "express"
import { editProfile, getCurrentUser, getOtherUsers } from "../controllers/user.controllers.js"
import isAuth from "../middlewares/isAuth.js"
import { upload } from "../middlewares/multer.js"


const userRouter = express.Router()


userRouter.get("/current",isAuth , getCurrentUser) // frontend se koi req nhi le rhe
userRouter.put("/profile",isAuth ,upload.single("image") , editProfile )
userRouter.get("/others",isAuth , getOtherUsers) 

export  default userRouter