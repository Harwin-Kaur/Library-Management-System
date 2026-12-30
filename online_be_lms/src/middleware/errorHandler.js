import { reponseClient } from './src/middleware/responseClient.js';

export const errorHandler = (error, req, res, next) => {
    const statusCode = error.statusCode || 500;
    const message = error.message;

    reponseClient({req, res, statusCode, message});

};