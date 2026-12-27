import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
        minLength:2,
        maxLength:100
    },
    description:{
         type:String,
        required:true,
        minLength:20,
        maxLength:500
    },
    images:[ {
        type:String
    }] , 
    validate:{
        validator:images => images.length <= 5,
        message:"A product can have at most 5 images"
    }
})