import productModel from "../models/porduct.model.js"
import { uploadfile } from "../services/storage.service.js"

export async function createProduct(req , res){

    console.log(req.body)
    console.log(req.files)

    const filesUrls = []

    for(let i = 0; i < req.files.length; i++){
        const response = await uploadfile({
            buffer:req.files[i].buffer,
            fileName:req.files[i].originalname
        })
        console.log(response)
        filesUrls.push(response.url)
    }

    console.log(filesUrls)

    const product = await productModel.create({
        title:req.body.title,
        description:req.body.description,
        price:{
            amount:req.body.price.amount,
            currenct:req.body.price.currency
        },
        sizes:req.body.sizes,
        images:filesUrls,
        seller:req.user.userId
    })

    res.status(200).json({
        message:"Product created successfully",
        data:{
            product
        }
    })
    
}

// fetch all products
export async function listAllProducts(req , res){
    const products = await productModel.find()
    console.log(products)

    res.status(200).json({
        message:"Products fetched successfully",
        data:{
            products
        }
    })
}