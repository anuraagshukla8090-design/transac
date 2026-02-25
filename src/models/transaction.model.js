const mongoose = require("mongoose")
const { Types } = require("mongoose")
const transactionSchema=new mongoose.Schema({
    fromAccount:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        index:true,
        reqired:true
    },
    toAccount:{
         type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        index:true,
        reqired:true
},
status:{
   type:String,
   enum:{
    values:["completed","pending","failed"]
    
   },
   default:"pending"
},
amount:{
    type:String,
    required:true,
    index:true
},

idemPotencyKey:{
    type:mongoose.Schema.Types.ObjectId,
    required:true,
    index:true,
    unique:true
}
},
{timestamps:true}
)

const TransactionModel=mongoose.model("transaction", transactionSchema)

module.exports=TransactionModel