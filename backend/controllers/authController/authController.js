const connection = require("../../models/dbconnect")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")

//  for signup 

const signupUser = async (req, res) => {
    
    const { user_name, email, phone_no, password } = req.body;

    const query = 'SELECT * FROM user WHERE email = ?';
    const query1 = 'INSERT INTO user SET ?';

    const salt = await bcrypt.genSalt(10);
    const pass = await bcrypt.hash(password, salt);

    const data1 = {
        user_name,
        email,
        phone_no,
        password: pass
    };

    connection.query(query, [email], (error, result) => {
        
        if (error) return res.send({ Error: error.sqlMessage });

        if (result.length) {
            return res.status(400).send({ message: "User ID already exists" });
        }

        // If no existing user, insert new one
        connection.query(query1, data1, (error, result) => {
            if (error) {
                return res.send({ Error: error.sqlMessage });
            }
            return res.send({ status: 200, Response: result });
        });
    });
}

// for signIn
const signInUser = async(req,res)=>{
    try{
        const sql = "SELECT * FROM  user WHERE email = ?"
        connection.query(sql, [req.body.email],(error,data)=>{
            if(error){
                return res.json({Error:"SignIn error in server"});
            }
            if(data.length> 0){
                bcrypt.compare(req.body.password.toString(),data[0].password,(err,response)=>{
                    if(err){
                        return res.json({Error: "password compare error"});
                        
                    }
                    if(response){
                        const{email,user_name,role_id}=data[0];
                        const token=jwt.sign({email,user_name,role_id}, "jwt-secrate-key",{expiresIn:"1d"})
                        
                        return res.json({
                            status:"Success",
                            token,
                            role_id,
                            user_name
                        })
                    }
                    else{
                        return res.json({Error:"Password not matched"});
                    }
                })

            }
            else{
                return res.json({Error:"No userId existed"});
            }
        })
    }
    catch(err){
        res.send(err.message);
    }
};


module.exports= {signupUser,signInUser}

