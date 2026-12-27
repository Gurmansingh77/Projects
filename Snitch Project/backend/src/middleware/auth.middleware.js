import { verifyAccessToken } from "../utils/auth.utils.js";

export function authenticate(req, res, next) {
  const accessToken = req.headers.Authorization?.split(" ")[1];

  if (!accessToken) {
    return res.status(401).json({
      message: "Access Token not found in request",
    });
  }

  try {
    const decoded = verifyAccessToken(accessToken);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
        message:"Invalid or expired access token"
    })
  }
}
