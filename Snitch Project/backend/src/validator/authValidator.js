import { body, validationResult } from "express-validator";

export const registerValidator = [
  body("email")
    .exists()
    .withMessage("Email is required")
    .bail()
    .isEmail()
    .withMessage("invalid Email Adress")
    .trim(),
  body("name")
    .exists()
    .withMessage("Name is required")
    .bail()
    .isString()
    .withMessage("Name must be string")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name length must be between 2-50 characters")
    .trim(),
  body("password")
    .exists()
    .withMessage("Passowrd is required")
    .bail()
    .isString()
    .withMessage("Passowrd must be string")
    .isLength({ min: 6 })
    .trim()
    .withMessage("Password must be 6 character long"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Inavlid request",
        errors: errors.array(),
      });
    }

    next();
  },
];

export const loginValidator = [
  body("email")
    .exists()
    .withMessage("Email is Required").bail()
    .isString()
    .withMessage("Email must be String").bail()
    .isEmail()
    .withMessage("Enter a valid Email")
    .trim(),
  body("password")
    .exists()
    .withMessage("Password is required").bail()
    .isString()
    .withMessage("password must be string").bail()
    .isLength({ min: 6 })
    .withMessage("Password should be atleast 6 character long")
    .trim(),

    (req , res , next) => {
      const errors = validationResult(req)

      if(!errors.isEmpty()){
        return res.status(400).json({
          message:"Invalid data",
          errors:errors.array()
        })
      }

      next()
    }
];
