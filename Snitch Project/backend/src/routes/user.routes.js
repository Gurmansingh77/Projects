import express from "express"
import { login, me, refresh, register } from "../controller/user.controller.js"
import { loginValidator, registerValidator } from "../validator/authValidator.js"
import { authenticate } from "../middleware/auth.middleware.js"

const router = express.Router()

router.post("/register" , registerValidator ,  register)

router.post("/login" , loginValidator , login)

router.post("/refresh" , refresh)

router.post("/me" , authenticate , me )

export default router