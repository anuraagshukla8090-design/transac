const userModel=require("../models/user.model")
const jwt=require("jsonwebtoken")
const cookieParser=require("cookie-parser");
const { urlencoded } = require("express");
const user = require("../models/user.model");
require("dotenv").config();

 async function userRegister(req,res) {
    const{email,password,name}=req.body

    const isExist= await userModel.findOne({email:email})
        if(isExist){
            return res.status(422).json({msg:"user already exist"})
        }

const user= await userModel.create({email,password,name})
    
    const token=jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"3d"})

   // res.cookie("token",token)

    res.status(201).json({
        user:{
        id:user._id,
        email:user.email,
        name:user.name
        },
        token
    })
 }




async function userLogin(req,res) {

    const {email,password}=req.body

    const user= await userModel.findOne({email}).select("+password")
    
    if(!user){
    
        return res.status(401).json({
           msg: "user not exist sign up first"
        })
    }
    const isValidPassword= await user.comparePassword(password)
    if(!isValidPassword){
        return res.status(401).json({
          msg:  "invalid emial or password"
        })
    }
    const token= jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:"3d"})

   // res.cookie("token",token)

    res.status(200).json({
        user:{
           id:user._id,
         email:user.email,
          name:user.name
        },
        token
    })
    
}
    


module.exports={
    userRegister,
    userLogin
}