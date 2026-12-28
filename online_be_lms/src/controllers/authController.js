import { hashPassword } from "../../utils/bcrypt.js";
import { createNewUser } from "../models/user/userModel.js";

export const insertNewUser = async (req, res, next)=> {
    try {
        //to do signup process
        //receive the user data
        //encrypt the password

        const {password} = req.body;
        req.body.password = hashPassword(password)
        
        //insert user into DB

        const user = await createNewUser(req.body); 

        // create a unique user activation link and send to their email

        
        res.json({
            status: "success",
            message: "TODO",
        });
        
    } catch (error) {
        next(error);
    }
};