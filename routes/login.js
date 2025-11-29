const express = require("express")
const router = express.Router();

// import login controller
const loginController = require("../controllers/loginController");
router.post("/", loginController.registerUser)

module.exports=router;