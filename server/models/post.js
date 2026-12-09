const con = require("./db_connect")
const bcrypt = require("bcrypt")

async function createTable() {
    let sql = `
      CREATE TABLE IF NOT EXISTS Post(
       postID INT NOT NULL, 
       post_content VARCHAR(255) NOT NULL,
       type_of_writing VARCHAR(255) NOT NULL,
       post_date VARCHAR(255) NOT NULL,
       post_likes INT,
       CONSTRAINT post_pk PRIMARY KEY(post_id),
       user_id INT,
       CONSTRAINT user_fk FOREIGN KEY(user_id) REFERENCES User(user_id)
    );`

    await con.query(sql)
}
createTable()

async function postExists(post) {
    let sql = `
      SELECT * FROM Pser 
      WHERE post_content=>?
    `
    let cuser = await con.query(sql, [post.post_content])
    return cuser[0]
}

//Create function
async function createPost(post) {
    
    let sql = `
      INSERT INTO Post(post_content, type_of_writing)
      VALUES(?, ?)
    `

    await con.query(sql, [post.post_content, post.type_of_writing])

    cuser = await postExists(post)
    return cuser
}


// Read function
async function readPost(post) {
    let cuser = await postExists(post)
    if(!cuser) throw Error("Post cannot be loaded or has been deleted")
        
    return cuser    
}

async function getPosts() {
    let sql = "SELECT * FROM Post;"

    return await con.query(sql)
}


module.exports = {getPosts, createPost, readPost }