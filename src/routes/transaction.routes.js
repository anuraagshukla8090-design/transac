const {Router}=require('express')
const transactionController=require("../controllers/transaction.controller")
const authMiddleware=require("../middleware/auth.middleware")
const transactionRoutes=Router();

transactionRoutes.post("/",authMiddleware,transactionController.createTransaction)




module.exports=transactionRoutes;