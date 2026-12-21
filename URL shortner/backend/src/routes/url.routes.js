import express from 'express'
import generateCode from '../utils/generateCode.js'
import urlModel from '../models/url.model.js'



const router = express.Router()

// gnerate a short code from a given long URl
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

    if(url.length > 2048){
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

// gives the data of complete URL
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

// delete API

router.delete("/:id" , async (req , res) => {
    const { id } = req.params

    const url = urlModel.findById(id)

    if(!url){
        return res.status(404).json({
            message:"URL not found"
        })
    }

    await urlModel.findByIdAndDelete(id)

    return res.status(200).json({
        message:"URL deleted"
    })
})


export default router