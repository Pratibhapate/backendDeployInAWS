const express = require("express")
const authRoute =express.Router();

const {signupUser, signInUser} = require("../../controllers/authController/authController")

authRoute.post('/signupUser', signupUser)
authRoute.post('/signInUser', signInUser)


module.exports = authRoute