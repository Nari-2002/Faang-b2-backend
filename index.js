const express=require('express')
const app=express()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
const mongoose=require('mongoose')

const userRoute=require("./routes/user_router")
const productRoute=require("./routes/product_router")
app.use("/user",userRoute)
app.use("/product",productRoute)

mongoose.connect("mongodb+srv://Faang:hello123@faang.v9xzp9j.mongodb.net/Faang")
.then(()=>{
    console.log("connected")
})
.catch((err)=>{
    console.log(err)
})

app.get("/",(req,res)=>{
    res.send("hello world")
})

app.listen(4000,()=>{
    console.log("http://localhost:4000")
})