import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//create user
export function createUser(req, res) {

    //check if user is admin to create another admin account
    if(req.body.role == "admin"){
        if(req.user.role !== "null"){
            if(req.user.role !== "admin"){
                return res.status(403).json({
                    success: false,
                    message: "You are unauthorized user.",
                });
                return
            }
        }
        else{
            res.status(403).json({
                success: false,
                message: "You are unauthorized user.",
            });
            return
        }
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10);  // Hash the password 10 times

    const user = new User({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        password: hashedPassword,   // Use the hashed password to save on DB
        role: req.body.role
    });
    user.save()
        .then((createdUser) => {
            res.status(200).json({"message" : "User created successfully"});
        })
        .catch((error) => {
            res.status(500).json({ error: error.message });
        });}

//user login
export function loginUser(req, res) {
    const email = req.body.email;
    const password = req.body.password;

    User.findOne({ email: email })
        .then((user) => {
            if (!user) {
                res.status(401).json({ message: "Invalid email or password" });
            } else {
                const isPasswordValid = bcrypt.compareSync(password, user.password);
                if (isPasswordValid) {
                    const token = jwt.sign({ 
                        email: user.email, 
                        firstName: user.firstName, 
                        lastName: user.lastName, 
                        role: user.role,
                        img : user.img  }, "Password987"); //use secret key ("Password987") to sign the token
                    res.status(200).json({ 
                        message: "Login successful",
                        token: token
                    });                   
                } else {
                    res.status(401).json({ message: "Invalid email or password" });
                }
            }
        })
        .catch((error) => {
            res.status(500).json({ error: error.message });
        });
}

//check the user is Admin?
export function isAdmin(req){
    if(req.user == null){
        return false
        }
    if(req.user.role !== "admin"){
    
    }
    return true
}



