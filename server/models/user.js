const regUser = [
    {
        /*username: username,
        password: password,
        firstname: firstname,
        lastname: lastname,
        bio: bio*/ 

        username: "olivepiedolphin",
        password: "olive123",
        firstname: "Sam",
        lastname: "Jones",
        bio: "Nice to meet"


    }
]

function getAllUsers() {
    return regUser;
}

module.exports = { getAllUsers }

const con = require("./db_connect")
const bcrypt = require("bcrypt")

async function createTable() {
    let sql = `
      CREATE TABLE IF NOT EXISTS User(
       user_id INT NOT NULL AUTO_INCREMENT,
       user_name VARCHAR(255) NOT NULL UNIQUE,
       user_password VARCHAR(255) NOT NULL,
       first_name VARCHAR(255) NOT NULL,
       last_name VARCHAR(255) NOT NULL,
       user_bio VARCHAR(255)
       CONSTRAINT user_pk PRIMARY KEY(user_id)
    );`

    await con.query(sql)
}
createTable()

async function userExists(user) {
    let sql = `
      SELECT * FROM User 
      WHERE userName=? 
    `
    let cuser = await con.query(sql, [user.userName])
    return cuser[0]
}

//Create/Register function
async function register(user) {
    let cuser = await userExists(user)
    if(cuser) throw Error("Username or Email already in use!")
    
    let hashedPassword = await bcrypt.hash(user.password, 10)
    
    let sql = `
      INSERT INTO User(user_name, user_password, first_name, last_name)
      VALUES(?, ?, ?, ?)
    `

    await con.query(sql, [user.user_name, hashedPassword, user.first_name, user.last_name])

    cuser = await userExists(user)
    return cuser
}

// Read/Login function
async function login(user) {
    let cuser = await userExists(user)
    if(!cuser) throw Error("Username  not in use!")
    
    let match = await bcrypt.compare(user.user_password, cuser.user_password)
    if(!match) throw Error("Password incorrect!")
        
    return cuser    
}

async function getAllUsers() {
    let sql = "SELECT * FROM User;"

    return await con.query(sql)
}

module.exports = { getAllUsers, register, login }



