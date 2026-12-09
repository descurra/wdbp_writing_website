const express = require("express")
const Post = require("../models/post")
const { post } = require("./user")
const router = express.Router()

router.get('/getPosts', async (req, res) => {
    try {
        const post = await Post.getPosts()
        res.send(post)
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})


.post('/createPost', async (req, res) => {
    try {
        const post = await Post.createPost(req.body)
        res.send({...post, postContent: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

.post('/readPost', async (req, res) => {
    try {
        const post = await Post.readPost(req.body)
        res.send({...post, postContent: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})
module.exports = router