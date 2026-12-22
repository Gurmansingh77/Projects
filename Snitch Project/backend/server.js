import app from "./src/app/app.js";
import connectDb from "./src/config/db.js";

const port = 3000
await  connectDb()
app.listen(port , () => {
    console.log("server is running on port " , port)
})