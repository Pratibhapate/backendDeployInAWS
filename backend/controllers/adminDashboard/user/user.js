const connection = require("../../../models/dbconnect")

const showUser = async (req, res) => {
  try {
    const query = "SELECT user_name, phone_no ,role_name, email  FROM user LEFT JOIN roles ON  user.role_id = roles.role_id ";

    connection.query(query, (error, result) => {
      if (error) {
        console.error("Database Error:", error.sqlMessage);
        return res.status(500).json({ status: 500, message: "Database error", error: error.sqlMessage });
      }

      res.status(200).json({ status: 200, data: result });
    });
  } catch (err) {
    console.error("Unexpected Error:", err.message);
    res.status(500).json({ status: 500, message: "Unexpected server error", error: err.message });
  }
};

const dltUser = (req, res) => {
  const email = req.params.email;

  const query = "DELETE FROM user WHERE email = ?";
  connection.query(query, [email], (err, result) => {
    if (err) {
      console.error("Error deleting user:", err.message);
      return res.status(500).json({
        status: 500,
        message: "Error deleting user"
      });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({
        status: 404,
        message: "User not found"
      });
    }

    return res.status(200).json({
      status: 200,
      message: "User deleted successfully"
    });
  });
};

module.exports={showUser, dltUser}