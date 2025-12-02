const connection = require("../../../models/dbconnect")

const showRole = async (req, res) => {
    const query = "SELECT * FROM roles"
    connection.query(query, (error, result) => {
        if (error) {
            console.log("error", error.sqlMessage)
        }
        else {
            res.send(result)
        }
    })
}

const addRole = async (req, res) => {
    const { role_id, role_name } = req.body
    const data = { role_id, role_name }

    const query = 'INSERT INTO roles SET ?'

    connection.query(query, data, (error, result) => {
        if (error) {
            return res.send({ Error: error.sqlMessage })
        }
        return res.send({ status: 200, Response: result })
    })
}

const dltRole = async (req, res) => {
    const data = req.params.role_id
    const query = 'DELETE FROM roles WHERE role_id = ?'

    connection.query(query, data, (error, result) => {
        if (error) {
            console.log("error", error.sqlMessage)
        }
        else {
            console.log(result);
            return res.send({ status: 200, Response: result })
        }
    })
}

const updateRole = async (req, res) => {
     const { role_name } = req.body;
  const { role_id } = req.params;
    const query = 'UPDATE roles SET role_name = ? WHERE role_id = ?';
  const data = [role_name, role_id];
    connection.query(query, data, (error, result) => {
        if (error) {
            console.error("Error", error.sqlMessage)
        }
        else {
            res.send({ status: 200, response: result })
        }
    })
}

module.exports = { addRole, showRole, dltRole, updateRole }