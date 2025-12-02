const mysql = require("mysql2");
const connection = mysql.createConnection(
    {
        user: "root",
        host: "localhost",
        password: "12345",
        port: 3306,
        database: "oldtechhub"
    }
)
connection.connect(function(error){
    if(error){
        console.log("Error", error.sqlMessage)
    }
    else{
        console.log("Database is Connected")
    }
})
module.exports = connection;