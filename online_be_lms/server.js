import express from 'express';
const app = express();
const PORT = process.env.PORT || 8000;

//DB Connection

import { dbConnect } from './src/config/dbConfig.js';
// dbConnect().then(console.log("DB Connected")).catch(error=> console.log(error));

//middlewares

import cors from 'cors';
import morgan from 'morgan';    

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

//api endpoints

import authRoute from "./src/routes/authRoute.js";
import { errorHandler } from './src/middleware/errorHandler.js';
import { reponseClient } from './src/middleware/responseClient.js';

app.use("/api/v1/auth", authRoute);

//server status
app.get("/", (req, res) => {

    const message = "Server is running";
    reponseClient({req, res, message});

});

app.use(errorHandler);

dbConnect()
    .then(()=> {
        app.listen(PORT, (error) => {
    error ? console.log(error) : console.log("server is running at http://localhost:" + PORT);
});

    })
    .catch(error=> console.log(error));

export default app;