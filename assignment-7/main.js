const mysql=require('mysql2/require')
const dotenv=require('dotenv')
dotenv.config()

async function getAllUsers(){
    const db=await mysql.createConnection({
        host:process.env.DB_HOST,
        port:process.env.DB_PORT,
        user:process.env.DB_USER,
        password:process.env.DB_PASSWORD,
        database:process.env.DB_APPDB
    })
}
const[rows]=await db.execute("SELECT * FROM users")
console.log(rows)
await db.end()
}
catch(err){
    console.log("ERROR:", err.message)
}
}


