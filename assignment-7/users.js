const db=require('./db')

async function getAllUsers(){
    const [result]=await db.execute('SELECT * FROM users')
    return result
}