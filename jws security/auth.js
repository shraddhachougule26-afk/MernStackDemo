const jwt=require('jsonwebtoken')
require('dotenv').config()
const{success,error}=require('./util')
const authenticate=(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1]
    if(!token){
        res.json(error("Invalid token"))
        return
    }
    req.user=



}