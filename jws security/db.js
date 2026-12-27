const mysql=require('mysql2/promise')
const dotenv=require('dotenv')
dotenv.config()

const db=mysql.createPool({
    host:process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    port:process.env.DB_PORT,
    user:process.env.DB_USER,
    database:process.env.DB_APPDB,
    connectionLimit:10,
    waitForConnections:true,
    allowPublicKeyRetrieval:true
})
module.exports=db