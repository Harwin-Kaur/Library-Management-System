import { hashPassword } from "../../utils/bcrypt.js";
import { createNewUser } from "../models/user/userModel.js";

export const insertNewUser = async (req, res, next)=> {
    try {
        //to do signup process
        //receive the user data 
        //encrypt the password

        const {password} = req.body;
        req.body.password = hashPassword(password);
        
        //insert user into DB

        const user = await createNewUser(req.body); 

        if(user?._id){
            // create a unique user activation link and send to their email
             res.json({
            status: "success",
            message: "TODO",
             });
             return;
        }

        // create a unique user activation link and send to their email
        res.json({
            status: "error",
            message: "Unable to create account try again later",
        });
        
    } catch (error) {
        if(error.message.includes("E1100 duplicate key erro collection")){
            error.message = "The email already exist for another user, please try different email or reset the password";
            error.statusCode = 200;   
        }
        next(error);
    }
};