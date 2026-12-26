import express from 'express';
const app = express();
const PORT = process.env.PORT || 8000;

//DB Connection

import { dbConnect } from './config/dbConfig.jsx';
dbConnect();


//middlewares

import cors from 'cors';
import morgan from 'morgan';


app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

//server status
app.get("/", (req, res) => {

    res.json({
        message: "Server is running",
    }); 

});

app.listen(PORT, (error) => {
    error ? console.log(error) : console.log(`Server is running at port ${PORT}`);
});
