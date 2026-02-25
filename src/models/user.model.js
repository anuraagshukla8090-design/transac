const mongoose=require("mongoose")
const bcrypt=require("bcryptjs")

const userSchema= new mongoose.Schema({
    email:{
        type:String,
        required:true,
        trim:true,
        lowercase:true,
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/]

    },

    name:{
        type:String,
        required:[true,"name is required for creanting account"]
    },

    password:{
        type:String,
        minlength:6,
        required:[true,"it is reqiuired"]
    }
    
},{timestamps:true})

userSchema.pre("save",async function(){
    if(!this.isModified("password")){
        return next()
    }
    const hash= await bcrypt.hash(this.password,10)
    this.password=hash;

   // return next()

})

userSchema.methods.comparePassword= async function(password){
    return await bcrypt.compare(password,this.password)
}

const user= mongoose.model("user",userSchema)

module.exports=user