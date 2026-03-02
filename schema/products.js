const mongoose= require("mongoose");

const productsSchema=new mongoose.Schema({
    name:{
        type:String
    },
    price:{
        type:Number
    },
    image:{
        type:String
    },
    description:{
        type:String
    },
    rating:{
        type:Number
    },
    category:{
        type:String
    }
    
})

module.exports=mongoose.model("product",productsSchema)
