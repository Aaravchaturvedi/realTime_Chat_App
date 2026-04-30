import jwt from "jsonwebtoken"
const genToken = async (userId) =>{
    try {
        const token = await jwt.sign({userId},
            process.env.JWT_SECRET,{expiresIn:"7d"})  //create token
            return token
    } catch (error) {
        console.log("gen token error")
    }
}

export default genToken