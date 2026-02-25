const userModel=require("../models/user.model")
const jwt= require("jsonwebtoken")
const cookieParser=require("cookie-parser")


async function authMiddleware(req,res,next) {
 const token= req.cookies?.token || req.headers.authorization?.split(" ")[1];
 
 if(!token){
    return res.status(401).json({
        msg:"unautorized access"
    })
 }try {
    const decoded=jwt.verify(token,process.env.JWT_SECRET)

    console.log("decoded token",decoded);
    console.log("looking for user id", decoded.userId);
    
    
    const user=await userModel.findById(decoded.userId).select("+password")
    if(!user){
        return res.status(401).json({msg:"user not found"})
    }
    req.user=user;
    return next();
 } catch (error) {
     return res.status(401).json({
        msg:"unautorized access"
    })
 }
 
}
module.exports=authMiddleware