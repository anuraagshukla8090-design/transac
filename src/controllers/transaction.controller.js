const { accountModel } = require("../models/account.model")
const transactionRoutes=require("../routes/transaction.routes")
const transactionModel=require("../models/transaction.model")
const { default: mongoose } = require("mongoose")


async function createTransaction(req,res) {
    const{fromAccount,toAccount,idempotencyKey,amount}=req.body


if(!fromAccount||!toAccount||!idempotencyKey||!amount){
    res.status(400).json({
        mes:"all things are required"
    })
}
     const fromuserAccount= await accountModel.findOne({
        id:fromAccount
     })

     const toUserAccount= await accountModel.findOne({id:toAccount})
    
     if(!fromuserAccount|| !toUserAccount){
        res.status(400).jsonj({
            msg:"invalid from account"
        })
     }
     if(!fromuserAccount|| !toUserAccount){
        return res.status(400).json({
            message:"invalid acc token"
        })
     }

     const isTransactionAlreadyExist=await transacionModel.findOne({
        idempotencyKey:idempotencyKey
     })
     if(isTransactionAlreadyExist){
        if(isTransactionAlreadyExist.status==="COMPLETED"){
            res.status(200).json({
                msg:"trasaction already completed"
            })
        }

      if(isTransactionAlreadyExist.status==="PENDING"){
            res.status(200).json({
                msg:"trasactio in process"
            })
        }
          if(isTransactionAlreadyExist.status==="FAILED"){
            res.status(500).json({
                msg:"trasaction already completed"
            })
        }
        if(fromAccount.status!=="ACTIVE" || toUserAccount.status!=="ACTIVE"){
            res.status(400).json({
                msg:"both account and to account"
            })
        }
     }
     const balance= await fromuserAccount.getBalance()

     if(balance<amount){
        return res.status(400).json({
            msg:"not enough balance"
        })
     }

     const session =await mongoose.startSession()
     session.startTransaction()

     const transaction =await transactionModel.create({
        fromAccount,
        toAccount ,
        amount,
        idemPotencyKey,
        status:"PENDING"

     },{session})

     const creditLedgerEntry =await ledgerModel.create({
        account:toAccount,
        amount:amount,
        transaction:transaction._id,
        type:"CREDIT"
     },{session})
     const debitLedgerEntry =await ledgerModel.create({
        account:toAccount,
        amount:amount,
        transaction:transaction._id,
        type:"DEBIT"
     },{session})

     transaction.status==="COMPLETED"
     await transaction.save({sesssion})

     await session.commitTransaction()
     session.endSession()
  
     return res.status(201).json({
        msg:"transaction completed successfuly"
     })

     
}

module.exports={
    createTransaction
}