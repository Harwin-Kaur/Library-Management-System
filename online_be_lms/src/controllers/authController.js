import { hashPassword } from "../../utils/bcrypt.js";
import { reponseClient } from "../middleware/responseClient.js";
import { createNewSession } from "../models/user/session/SessionModal.js";
import { createNewUser } from "../models/user/userModel.js";
import { v4 as uuidv4} from 'uuid';
import { userActivationUrlEmail } from "../services/email/emailService.js";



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

             const session =  await createNewSession({
                token: uuidv4(),
                association: user.obj,
             });
            
             if(session?._id){
                const url = `${process.env.ROOT_URL}/activate-user?sessionID=${session._id}&t=${session.token}`

                //send this url to their email
                console.log(url);

                const emailId = userActivationUrlEmail({    
                    email: user.email,
                    url,
                    name: user.fname,
                });

                if(emailId){
                    const message = "We have sent you an email with activation link, please check your email and follow the instruction to activate your account"
                    return reponseClient({req, res, message});
                }
             }
        }

        throw new Error("Unable to craeate an account, try again later");

        // create a unique user activation link and send to their email
        res.json({
            status: "error",
            message: "Unable to create account try again later",
        });
        
    } catch (error) {
         if (error.message.includes("E11000")) {
        error.message = "The email already exist for another user, please try different email or reset the password";
        error.statusCode = 400;
    }
        next(error);
    }
};