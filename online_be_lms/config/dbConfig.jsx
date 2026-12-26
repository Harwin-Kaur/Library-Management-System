import moongose from "mongoose";

export const dbConnect = async () => {

    console.log(process.env.MONGO_URL);

    if(!process.env.MONGO_URL){
        throw new Error("Provide MONGO_URL connection string");
    }

   const con = await moongose.connect(process.env.MONGO_URL);
}   