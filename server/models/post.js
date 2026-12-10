const con = require("./db_connect")
const bcrypt = require("bcrypt")

async function createTable() {
    let sql = `
      CREATE TABLE IF NOT EXISTS Post(
       postID INT NOT NULL AUTO_INCREMENT, 
       postContent VARCHAR(255) NOT NULL,
       typeOfWriting VARCHAR(255) NOT NULL,
       postDate VARCHAR(255) ,
       postLikes INT DEFAULT 0,
       CONSTRAINT post_pk PRIMARY KEY(post_id),
       userID INT,
       CONSTRAINT user_fk FOREIGN KEY(user_id) REFERENCES User(user_id)
    );`

    await con.query(sql)
}
createTable()

async function postExists(post) {
    let sql = `
      SELECT * FROM Post 
      WHERE post_content=?
    `
    let cuser = await con.query(sql, [post.post_content])
    return cuser[0]
}

//Create function
async function createPost(post) {
    
    let sql = `
      INSERT INTO Post(postContent, typeOfWwriting, postDate, userID)
      VALUES(?, ?, ?, ?)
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