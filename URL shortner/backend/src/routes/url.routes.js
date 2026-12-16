import express from 'express'
import generateCode from '../utils/generateCode.js'
import urlModel from '../models/url.model.js'



const router = express.Router()

router.post("/" , async function(req , res){
    const { url } = req.body

    if(!url){
        return res.status(401).json({
            error:"please enter URL"
        })
    }

    if((url.startsWith("http://")) == false && (url.startsWith("https://")) == false){
        return res.status(401).json({ error : "plase enter valid URL"})
    }

    if(url.length > 248){
        return res.status(400).json({ error: "URL is too long"})
    }

    const code = generateCode()
    const newUrl = await urlModel.create({
        originalUrl:url,
        shortCode:code
    })

    return res.status(201).json({
        message:"URL created successfully",
        data:{
            originalUrl:newUrl.originalUrl,
            shortCode:newUrl.shortCode
        }
    })
    
})

router.get("/get" , async function(req , res){
    const urls = await urlModel.find()
    console.log(urls)
    return res.status(200).json({
        message:"URLs fetched successfully",
        data:{
            urls
        }
    })
})

export default router