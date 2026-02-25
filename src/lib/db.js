require("dotenv").config()
const mongoose=require("mongoose")


function connectTODB(){
    mongoose.connect(process.env.MONGO_URI).then(()=>{
        console.log("mongoose is connected");
        
    })
}

module.exports=connectTODB

