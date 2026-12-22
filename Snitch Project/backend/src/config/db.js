import mongoose  from "mongoose";
import config from "./config.js";

async function connectDb(){
    mongoose.connect(config.MONGO_URI)
    console.log("Database connected")
}

export default connectDb