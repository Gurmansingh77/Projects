import express from 'express'
import { cartValidator } from '../validator/cartValidator.js'
import { authenticate } from '../middleware/auth.middleware.js'

const router = express.Router()


router.post("/" , cartValidator , authenticate)

export default router