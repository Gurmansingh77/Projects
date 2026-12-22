import express from "express"
import { register } from "../controller/user.controller.js"
import { registerValidator } from "../validator/authValidator.js"

const router = express.Router()

router.post("/register" , registerValidator ,  register)

export default router