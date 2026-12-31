import SessionSchema from "./SessionSchema.js";

//insert new session
export const createNewSession = (SessionObj) => {
return SessionSchema(SessionObj).save();
}
