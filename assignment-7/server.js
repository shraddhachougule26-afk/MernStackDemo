const express=require('express')
const db=require('./db')

const app=express()
app.use(express.json())

app.get("/users",async(req,res)=>{
    const sql="SELECT * FROM users"
    const[rows]=await db.execute(sql)
    res.json(rows)
})
//get user by id
app.get('/users/:userId',async (req,res)=>{
    const sql="SELECT * FROM users WHERE id=?"
    const [result]=await db.execute(sql,[req.params.userId])
})
//get user by email
app.get("/users/email/:email",async (req,res)=>{
    const sql="SELECT * FROM users WHERE email=?"
    const [rows]=await db.execute(sql,[req.params.email])
    if(rows[0])
        res.json(rows[0])
    else
        res.json("user not found")
})
app.post("/users",async (req,res)=>{
    const sql="INTO users(name,email,password,phone,designation,role) VALUES (?,?,?,?,?,?)"
    const {name,email,password,phone,designation,role}=req.body
})
app.listen(3000, (err) => {
    console.log(`server started at port 3000`)
})