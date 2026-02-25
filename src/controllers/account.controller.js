const accountModel=require("../models/account.model")
const jwt=require("jsonwebtoken")
const cookieParser=require("cookie-parser");
require ("dotenv").config()

async function createAccountController(req,res) {
    const user= req.user

    const account= await accountModel.create({
        user:user._id
    })
    res.status(201).json({
        account
    })
}

module.exports={
    createAccountController
}