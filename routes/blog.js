require("dotenv").config();
const express = require("express");
const Blog = require("../models/blog");
const jwt = require("jsonwebtoken");
const User = require("../models/users");
const router = express.Router();

router.post("/create", async (req, res) => {
    try {
        const { title, content, authorId } = req.body;
        const token = req.headers.authorization
        console.log(token)

        const data = jwt.verify(token, process.env.SECRET_KEY)
        console.log(data)
        const userId = data.id
        const user = User.findOne({id:userId})
        if(!user){
            res.status(400).send("unauthorised")
        }
        const blog = await Blog.create({ title, content, authorId });
        res.status(201).json(blog);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const blogs = await Blog.find();
        res.status(200).json(blogs);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;