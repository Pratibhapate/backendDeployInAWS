const express = require('express');
const userRoute =express.Router();

const{showUser, dltUser} = require("../../../controllers/adminDashboard/user/user")
userRoute.get("/showUser", showUser)
userRoute.delete("/dltUser/:email", dltUser)

module.exports = userRoute;
