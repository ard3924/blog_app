const mongoose = require('mongoose')

const blogSchema = new mongoose.Schema({
    author: { type: String, require: true },
    title: String,
    content: String, 
    image: String
    });
module.exports = mongoose.model('blogs', blogSchema)
