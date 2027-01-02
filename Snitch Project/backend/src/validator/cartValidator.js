import { body, validationResult } from "express-validator";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

export const cartValidator = [
  body("products")
    .isArray({ min: 1 })
    .withMessage("Products must be a non-empty array"),

  body("products.*")
    .isObject({ strict: true })
    .withMessage("Each product must be an object"),

  body("products.*.product")
    .isString()
    .withMessage("Product ID must be a string")
    .bail()
    .isMongoId()
    .withMessage("Invalid product ID"),

  body("products.*.quantity")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Quantity must be an integer greater than or equal to 1")
    .toInt(),

  body("products.*.size")
    .exists()
    .withMessage("Size is required")
    .isString()
    .withMessage("Size must be a string")
    .bail()
    .isIn(sizes)
    .withMessage("Size must be XS, S, M, L, XL or XXL"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array(),
      });
    }

    next();
  },
];
