import express from "express"
import router from "../routes/user.router.js"

const app = express()
app.use("/api/auth" , router)
export default app