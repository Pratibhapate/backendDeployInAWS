// for server (part1)
const express = require("express");
const app = express();
app.use(express.json());
const port = 4000;
// for server

// for connecting my frontend
const cors = require("cors");
app.use(cors());

// for connecting my route
const authRoute= require("./routes/authRoute/authRoute")
app.use("/", authRoute)

const roleRoute = require("./routes/adminRoute/roles/rolesRoute")
app.use("/", roleRoute)
const userRoute = require("./routes/adminRoute/user/userRoute")
app.use("/", userRoute)


// for server (part2)
app.listen(port,()=>{
    console.log(`server is running on the ${port} port `)
})