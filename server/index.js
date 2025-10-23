const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const UserModel = require('./models/Users')

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://shanto256:shanto2566@cluster0.pjzivmb.mongodb.net/database?retryWrites=true&w=majority&appName=Cluster0")

app.get('/getUsers',(req, res) =>{
    UserModel.find()
    .then(users =>res.json(users))
    .catch(err => res.json(err))
})

app.listen(3001, ()=>{
    console.log("server is running")
})