const express=require('express')
const router=express.Router()
const products=require("../schema/products")

router.get("/",(req,res)=>{
    products.find()
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        res.send(err)
    })

})

module.exports=router