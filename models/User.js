const mongoose=require('mongoose')
const jwt = require('jsonwebtoken')
const { type } = require('os')

// defining the user Schema
const userSchema = new mongoose.Schema({
    name:{ type:String, required: [true]},
    phone: {type:String, required:true},
    county: {type:String, required:true},
    Gender: {type:String, enum:['male','female','other']},
    createdAt:{type:Date,default:Date.now}
})
module.exports = mongoose.model('User', userSchema);