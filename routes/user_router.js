const express=require('express')
const router=express.Router()
const puser=require("../schema/users")
const jwt=require("jsonwebtoken")
const sk="faang"
const authMiddleware=(req,res,next)=>{
    if(req.headers.authorization){
        const token=req.headers.authorization
        jwt.verify(token,sk,(err,data)=>{
            if(err){
                res.send(err)
            }
            else{
                req.data=data
                next()
            }
        })
    }
    else{
        res.send("no token")    
    }
}


router.get("/",authMiddleware,(req,res)=>{
    const token=req.headers.authorization
    const {data}=jwt.decode(token)
    // console.log(d)

    if(data._id){
        puser.findById(data._id)
        .then((data)=>{
            res.send(data)
        })
        .catch((err)=>{
            res.send(err)
        })
    }
    else{
        res.send("no id")
    }
})

router.post("/",(req,res)=>{
    puser.create(req.body)
    .then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        res.send(err)
    })
})

router.post("/login",(req,res)=>{
    puser.findOne({email:req.body.email})
    .then((data)=>{
        if(data.password==req.body.password){
            const token=jwt.sign({data},sk)
            res.send({name:data.name,token:token})
        }
        else{
            res.send("wrong password")
        }
    })
    .catch((err)=>{
        res.send(err)
    })
})

router.post("/add_to_cart", authMiddleware, (req, res) => {

    const userId = req.data.data._id   // from token
    const productId = req.body.productId
    const quantity = req.body.quantity ? req.body.quantity : 1

    puser.findById(userId)
    .then((user) => {

        if (!user) {
            return res.status(404).send("User not found")
        }

        // check if product already exists in cart
        const existingIndex = user.cart.findIndex(
            item => item.productId === productId
        )

        if (existingIndex > -1) {
            user.cart[existingIndex].quantity += quantity
        } else {
            user.cart.push({
                productId: productId,
                quantity: quantity
            })
        }

        return user.save()
    })
    .then((updatedUser) => {

        if (!updatedUser) return   // prevents double response

        res.send({
            message: "Product added to cart",
            cart: updatedUser.cart
        })
    })
    .catch((err) => {
        res.status(500).send(err)
    })

})
                         
module.exports=router
