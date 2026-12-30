
import { body, validationResult } from "express-validator";

export const createProductValidator = [

    // TITLE
    body("title")
        .exists().withMessage("Product title is required")
        .bail()
        .isString().withMessage("Title must be a string")
        .bail()
        .trim()
        .notEmpty().withMessage("Product title cannot be empty")
        .bail()
        .isLength({ min: 2, max: 100 })
        .withMessage("Title must be between 2 and 100 characters"),

    // DESCRIPTION
    body("description")
        .exists().withMessage("Product description is required")
        .bail()
        .isString().withMessage("Description must be a string")
        .bail()
        .trim()
        .notEmpty().withMessage("Description cannot be empty")
        .bail()
        .isLength({ min: 20, max: 500 })
        .withMessage("Description must be between 20 and 500 characters"),

    // IMAGES
    body("images")
        .optional()
        .isArray().withMessage("Images must be an array")
        .bail()
        .custom(images => images.length <= 5)
        .withMessage("A product can have at most 5 images"),

    body("images.*")
        .optional()
        .isString().withMessage("Each image must be a string")
        .bail()
        .trim()
        .notEmpty().withMessage("Image URL cannot be empty"),

    // PRICE AMOUNT
    body("price.amount")
        .exists().withMessage("Product price is required")
        .bail()
        .isFloat({ gt: 0 })
        .withMessage("Price must be a positive number"),

    // PRICE CURRENCY
    body("price.currency")
        .optional()
        .isString().withMessage("Currency must be a string")
        .bail()
        .trim()
        .isIn(["INR", "USD"])
        .withMessage("Currency must be INR or USD"),

    // SIZE
    body("size")
        .optional()
        .isArray().withMessage("Size must be an array"),

    body("size.*.size")
        .exists().withMessage("Size is required")
        .bail()
        .isString().withMessage("Size must be a string")
        .bail()
        .trim()
        .isIn(["XS", "S", "M", "L", "XL", "XXL"])
        .withMessage("Invalid product size"),

    body("size.*.stock")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Stock must be a non-negative integer"),

    // SELLER
    body("seller")
        .exists().withMessage("Seller ID is required")
        .bail()
        .isMongoId()
        .withMessage("Invalid seller ID")

];

// VALIDATION ERROR HANDLER
export const validateProduct = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            message: "Invalid request",
            errors: errors.array()
        });
    }

    next();
};
