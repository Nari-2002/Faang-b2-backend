const mongoose= require("mongoose");

const userSchema=new mongoose.Schema({
    name:{
        type:String,
    },
    email:{
        type:String,
        
    },
    password:{
        type:String,
    },
    cart:{
        type:Array,
        default:[]
    }
})

module.exports=mongoose.model("puser",userSchema)