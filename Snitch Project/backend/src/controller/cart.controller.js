import cartModel from "../models/cart.model"
import productModel from "../models/porduct.model"

export async function createCart(req , res){
    const { productId , quantity , size } = req.body

    const product = await productModel.findById(productId)

    if(!product){
        return res.status(200).json({
            message:"Product not found"
        })
    }

    const selectedSize = product.sizes.find(s => s.size === size)

    if(!selectedSize){
        return res.status(400).json({
            message:"Inavalid size"
        })
    }

    if(selectedSize.stock < quantity){
        return res.status(400).json({
            message:"Insufficient stock"
        })
    }

    const cart = (await cartModel.create({user:req.user.userId})) ?? await cartModel.create({user:req.user.userId})

    const productInCart = cart.products.find(p => p.product.toString() === productId)

    if(productInCart){
        return res.status(400).json({
            message:"Product already exists in cart"
        })
    }

    
} 

