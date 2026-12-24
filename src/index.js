// require('dotenv').config({path:'/.env'})
import dotenv from "dotenv";
import connectDB from "./db/index.js";
import { app } from "./app.js"; // adjust if your export is default

dotenv.config({
    path: "./.env"
});

connectDB()
    .then(() => {
        const port = process.env.PORT || 8000;
        app.listen(port, () => {
            console.log(`server is running at port :${port}`);
        });
    })
    .catch((err) => {
        console.log("MONGO DB CONNECTION FAILED", err);
    });




/*
import mongoose from "mongoose";
import {DB_NAME} from "./constants";

import express from "express"
const app = express()

(async()=>{
    try{
       await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error", (error) => {
        console.error("ERROR:", error);
        throw error
    })
    app.listen(process.env.PORT, () => {
        console.log(`App is listening on port ${process.env.PORT}`)
    }) } catch (error) {
        console.error("ERROR:", error)
        throw err
    }
})
*/
