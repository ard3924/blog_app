const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name: { type: String, require: true },
    location: String,
    school: String, 
    course: String
    });
module.exports = mongoose.model('users', userSchema)
