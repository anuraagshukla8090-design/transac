const { Types } = require("mongoose")

const mongoose=require("mongoose")

const ledgerSchema=new mongoose.Schema({
    account:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        immutable:true,
        index:true
    },
    amount:{
        type:Number,
        required:true,
        immutable:true   
    },
    transaction:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"account",
        immutable:true,
        index:true,
        required:true
    },
    type:{
        type:String,
        enum:{
            values:["CREDIT" , "DEBIT"]
        },
        required:true,
        immutable:true
    }

})

function preventLedgerModification(){
    throw new console.error("ledger is immutable");
    
}

ledgerSchema.pre("findonby",preventLedgerModification)
ledgerSchema.pre("updateOne",preventLedgerModification)
ledgerSchema.pre("deleteOne",preventLedgerModification)
ledgerSchema.pre("remove",preventLedgerModification)
ledgerSchema.pre("deleteMany",preventLedgerModification)

const ledgerModel=mongoose.model("legder",ledgerSchema)

module.exports =ledgerModel