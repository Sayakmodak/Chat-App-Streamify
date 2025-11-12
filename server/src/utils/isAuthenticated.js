import jwt from "jsonwebtoken";

export const isAuthenticated = async (req, res) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(404).json({
        success: false,
        message: "Could not find the token",
      });
    }

    const decode = jwt.verify(token, JWT_SECRET_KEY);
    if (!decode) {
      return res.status(404).json({
        success: false,
        message: "Can not able to decode or invalid token",
      });
    }

    req.id = decode.id;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to authenticate",
    });
  }
};
