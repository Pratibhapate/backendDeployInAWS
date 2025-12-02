const express = require("express");
const roleRoute = express.Router();

const {addRole, showRole, dltRole, updateRole}=require("../../../controllers/adminDashboard/roles/roles")

roleRoute.post('/addRole', addRole)

roleRoute.get("/showRole", showRole)

roleRoute.delete("/dltRole/:role_id", dltRole)

roleRoute.patch("/updateRole/:role_id", updateRole)

module.exports= roleRoute;