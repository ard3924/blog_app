const express = require('express')
const router = express.Router();
const Blog = require('../models/userModels');
const userModels = require('../models/userModels');
router.get('/', async (req, res) => {
    const blogs = await Blog.find();
    res.json(blogs);

});
router.post('/add', async (req, res) => {
    const newBlog = new userModels(req.body);
    await newBlog.save();
    res.json(newBlog);
})
module.exports = router;