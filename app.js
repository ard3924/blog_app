const express=require('express')
const app=express()
require('dotenv').config()
const PORT=process.env.PORT
require('./connection')
const connectDB = require('./connection')
const userModel = require('./models/userModels')
const userroutes = require('./routes/userRoutes')
const myModel = require('./models/mymodel')
const myroutes = require('./routes/myroutes')
connectDB()
app.use(express.json())
app.use('/data',myroutes)
app.use('/api',userroutes)
// app.use('/add',userroutes)


app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
})



