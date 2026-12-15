import { generateStreamToken } from "../lib/stream.js";
import { friendModel } from "./../models/friends.model";

export const getSteamToken = async (req, res) => {
  try {
    const userId = req.id;
    const token = generateStreamToken(userId);
    return res.status(200).json({
      message: "Token created successfully",
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
