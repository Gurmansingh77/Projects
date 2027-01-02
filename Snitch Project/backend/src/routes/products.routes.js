import express from "express";
import { createProductValidator } from "../validator/productValidator.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { createProduct, listAllProducts } from "../controller/product.controller.js";
import multer from "multer";

const router = express.Router();
const upload = multer({
  storage: multer.memoryStorage(),
  limit: {
    files:5, 
    fileSize: 1 * 1024 * 1024,
  },
  
});

// create the product and save the data in DB and images will be saved in image kit
router.post(
  "/",
  //   M1
  authenticate,

  //   M2

  (req, res, next) => {
    if (req.user.role !== "seller") {
      return res.status(403).json({
        message: "User is not authorized to create Products",
      });
    }
    next();
  },

  // M3
  upload.array("images"),

  //   M4
  (req, res, next) => {
    req.body.price = JSON.parse(req.body.price);
    req.body.sizes = JSON.parse(req.body.sizes);

    next();
  },
//   M5
  createProductValidator,

  //   M6
  createProduct,
);

router.get("/" , authenticate , listAllProducts)

export default router;
