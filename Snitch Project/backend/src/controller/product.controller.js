import { uploadfile } from "../services/storage.service.js"

export async function createProduct(req , res){

    console.log(req.body)
    console.log(req.files)

    for(let i = 0; i < req.files.length; i++){
        const response = await uploadfile({
            buffer:req.files[i].buffer,
            fileName:req.files[i].originalname
        })
        console.log(response)
    }

    res.status(200).json({
        message:"Dummy response"
    })
    
}