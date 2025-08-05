const express = require('express')
const router = express.Router();
const User = require('../models/mymodel');
const myModels = require('../models/mymodel');
router.get('/', async (req, res) => {
    const users= await User.find();
    res.json(users);

});
router.post('/new', async (req, res) => {
    const newUser = new myModels(req.body);
    await newUser.save();
    res.json(newUser);
})
//PUT-update new blog
router.put('/update/:id', async (req, res) => {
    const updateUser=await User.findByIdAndUpdate(
        req.params.id, 
        req.body, 
        {new: true});
        res.json(updateUser);
});
//delete
router.delete('/delete/:id', async (req, res) => {
    const deleteUser = await User.findByIdAndDelete(req.params.id);
    res.json({message:'user deleted'});
    });
module.exports = router;