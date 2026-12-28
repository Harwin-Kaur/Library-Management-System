import moongose from "mongoose";

export const dbConnect = async () => {

    if(!process.env.MONGO_URL){
        throw new Error("Provide MONGO_URL connection string");
}   

return moongose.connect(process.env.MONGO_URL);

};


// export const dbConnect = async () => {

//     try {
//         if(!process.env.MONGO_URL){
//         throw new Error("Provide MONGO_URL connection string");
//     }

//     const con = await moongose.connect(process.env.MONGO_URL);
//     con && console.log("MongoDB is connected");
        
//     } catch (error) {
//         console.log(error);
//     }
// }   
