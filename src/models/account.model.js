const mongoose = require ("mongoose")
const ledgerModel=require("../models/ledger.model")
const { Types } = require("mongoose")

const accountSchema= new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
          index:true,
        required:true
    },

    status:{
        type:String,
        enum:{
           values: ["active" ,"closed", "frozen"],
          
        },
         default:"active"
    },

    currency:{
        type:String,
        default:"INR",
        required:true
    },

},{timestamps:true})

accountSchema.index({user:1,currency:1},{unique:true})

accountSchema.methods.getBalance=async function(){
    const balanceData=await ledgerModel.aggregate([
        {$match:{account:this._id}},
        {
            $group:{
                _id:null,
               
               
                  totalCredit:{
                    $sum:{
                        $cond:[
                            {$eq:["$type","$CREDIT"]},
                            "$amount",
                            0
                        ]
                    }
                },
                 totalDebit:{
                    $sum:{
                        $cond:[
                            {$eq:["$type","$DEBIT"]},
                            "$amount",
                            0
                        ]
                    }
                }


            },
            $project:{
                _id:0,
                balance:{$substract:["$totalCredit","$totalDebit"]}
            }
        }
    ])
    if(balanceData.length===0){
        return 0
    }
    return balanceData.length[0].balance
}

const accountModel= mongoose.model("account",accountSchema)

module.exports={
    accountModel
}