import mongoose, { mongo } from "mongoose";

const cartSchema = mongoose.Schema({
    products:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                required:true,
                ref:"snitchproducts"
            },
            quantity:{
                type:Number,
                default:1,
                min:1,
                required:true
            },
            size:{
                type:String,
                enum:["XS" , "S" , "M" , "L" , "XL" , "XXL"],
                required:true
            } 
        }
    ],
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"snitchUsers",    
        required:true
    }
})

const cartModel = mongoose.model("cartModel" , cartSchema)
export default cartModel