import express from "express";
import authRoutes from "../routes/user.routes.js";
import cookieParser from "cookie-parser";
import productRouter from "../routes/products.routes.js";

const app = express();

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// authentication
app.use("/api/auth", authRoutes);
// products
app.use("/api/products" , productRouter)

export default app;