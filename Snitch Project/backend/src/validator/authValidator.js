import { body, validationResult } from "express-validator";

export const registerValidator = [
  body("email")
    .exists()
    .withMessage("Email is required").bail()
    .isEmail()
    .withMessage("invalid Email Adress")
    .trim(),
  body("name")
    .exists()
    .withMessage("Name is required").bail()
    .isString()
    .withMessage("Name must be string")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name length must be between 2-50 characters")
    .trim(),
  body("passowrd")
    .exists()
    .withMessage("Passowrd is required").bail()
    .isString()
    .withMessage("Passowrd must be string")
    .isLength({ min: 6 })
    .trim()
    .withMessage("Password must be 6 character long"),

    (req , res , next) => {
        const errors = validationResult(req)

        if(!errors){
            return res.status(400).json({
                message:"Inavlid request",
                errors:errors.array()
            })
        }

        next()
    } 
];
