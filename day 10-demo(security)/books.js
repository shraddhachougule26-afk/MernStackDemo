const express=require('express')
const db=require('./db')
require('dotenv').config()
const{success,error}=require('./util')
    const{authenticate}=require('./auth')
const router=express.Router()

router.get("/",authenticate,async (req,res)=>{
    const sql="SELECT * FROM books"
    const [rows]=await db.execute(sql)
    res.json(success(rows))
})
module.exports=router