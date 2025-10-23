const mongoose =require('mongoose')

const UserSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
    roll: Number
})
const UserModel = mongoose.model("users", UserSchema)
module.exports = UserModel