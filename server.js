
const app=require("./src/app");
const connectTODB = require("./src/lib/db");
require("dotenv").config()



connectTODB()

app.listen(3000,()=>{
    console.log("server is running on port 3000");
    

})

