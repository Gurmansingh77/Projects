import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import {
  createAccessToken,
  createRefreshToken,
  verifyRefreshToken,
} from "../utils/auth.utils.js";

export async function register(req, res) {
  const { email, name, password } = req.body;

  const isUserAlreadyExist = await userModel.findOne({
    email,
  });

  if (isUserAlreadyExist) {
    return res.status(401).json({
      message: "User already exists",
      errors: [
        {
          field: "email",
          message: "user Already exists with this email address",
        },
      ],
    });
  }

  const user = await userModel.create({
    email,
    name,
    passwordHash: await bcrypt.hash(password, 12),
  });

  const accessToken = createAccessToken({
    userId: user._id,
    role: user.role,
  });
  const refreshToken = createRefreshToken({
    userId: user._id,
    role: user.role,
  });

  await userModel.findByIdAndUpdate(user._id, {
    refreshToken,
  });

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });

  res.status(201).json({
    message: "User registered Successfully",
    data: {
      user: {
        email: user.email,
        name: user.name,
        id: user._id,
      },
      accessToken,
    },
  });
}

export async function login(req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email });

  if (!user) {
    return res.status(400).json({
      message: "Invalid Email or Password",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    return res.status(400).json({
      message: "Invalid Email or Password",
    });
  }

  const accessToken = createAccessToken({
    userId: user._id,
    role: user.role,
  });

  const refreshToken = createRefreshToken({
    userId: user._id,
    role: user.role,
  });

  await userModel.findOneAndUpdate(
    {
      email,
    },
    {
      refreshToken,
    },
  );

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
  });

  res.status(200).json({
    message: "User logged in Successfully",
    data: {
      id: user._id,
      email: user.email,
      name: user.name,
    },
    accessToken,
  });
}

export async function refresh(req, res) {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            message: "Refresh token not found"
        });
    }

    try {

        const decoded = verifyRefreshToken(refreshToken);

        const { userId, role } = decoded;

        const user = await userModel.findById(userId);

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        if (refreshToken !== user.refreshToken) {
            return res.status(401).json({
                message: "Refresh token mismatch"
            });
        }

        const accessToken = createAccessToken({
            userId,
            role
        });

        const newRefreshToken = createRefreshToken({
            userId,
            role
        });

        // Update refresh token in database
        await userModel.findByIdAndUpdate(user._id, {
            refreshToken: newRefreshToken
        });

        // Set new refresh token in cookie
        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true
        });

        return res.status(200).json({
            message: "Tokens rotated successfully",
            data: {
                user: {
                    email: user.email,
                    name: user.name,
                    id: user._id
                },
                accessToken
            }
        });

    } catch (error) {

        console.log("REFRESH ERROR:", error);

        return res.status(401).json({
            message: "Invalid refresh token"
        });
    }
}

export async function me(req , res){

    const { userId , role } = req.user
    const user = await userModel.findById(userId)

    return res.status(200).json({
        message:"User found successfully",
        data:{
            user:{
                email:user.email,
                name:user.name,
                id:user._id
            }
        }
    })
}