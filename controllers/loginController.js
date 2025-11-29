// import the userschema
const { User } = require('../models/User');
// import the bcrypt for password hashing
// const bcrypt = require("bcrypt")
// import jwt
const jwt = require("jsonwebtoken");
// import the secretkey from dotenv 
// const JWT_SECRET = process.env.JWT_SECRET;

// CONTROLLER TO REGISTER THE USER
exports.registerUser = async (req, res)=>{
    // collect details passed on from postman
    const{name,phone,county,gender} = req.body;

    // create the user
    // hash the password

    // create the user
    const newUser = new User ({
        name,
        phone,
        county,
        gender
    })
    // create the user on db
    const user = await newUser.save();

    // registration successful
    res.status(201).json({message: "User account created successfully"})

}