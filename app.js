const express=require('express')
const mongoose=require('mongoose');

const app = express();
app.use(express.json())


require('dotenv').config();

const cors=require('cors');

// import the routes

const loginRoutes = require('./routes/login');
app.use("/api/auth", loginRoutes);
// connect to Mongodb 
mongoose.connect(process.env.MONGO_URI,).then(()=>{
    console.log('Mongodb connected successfully');
}).catch((err)=>{
    console.error('Error  connecting to Mongodb', err.message)

})

// define the port
const PORT = process.env.PORT || 5000;

// start the server
app.listen(PORT, ()=>{
    console.log(`The server is running on port ${PORT}`)
})