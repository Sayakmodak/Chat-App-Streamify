import { userModel } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { upsertUsers } from "../lib/stream.js";
dotenv.config({});

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    // console.log(name, email, password);

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "all fields are required",
      });
    }
    // checking the password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be more than 6 characters",
      });
    }

    // email format checking
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(email)) {
      return res.status(400).json({
        message: "Invalid email address, check the email name",
      });
    }

    // if the user already exists
    const isUserExists = await userModel.findOne({ email: email });
    if (isUserExists) {
      return res.status(400).json({
        success: false,
        message: "User already exists, try different email",
      });
    }

    // hashing the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const randomNum = Math.floor(Math.random() * 100) + 1;
    const randomAvatarPic = `https://api.dicebear.com/11.x/adventurer/svg?seed=${randomNum}`;

    // create and store the user in the db
    const user = await userModel.create({
      fullName: name,
      email: email,
      password: hashedPassword,
      profilePic: randomAvatarPic,
    });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    res.cookie("token", token, {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      secure: false,
    });

    // 1. create the user in the db
    // 2. create the user in the STREAM
    try {
      // upsert the user in Stream
      await upsertUsers({
        id: user._id.toString(),
        name: user.fullName,
        image: user.profilePic || "",
      });
      console.log(`Stream user created for ${user.fullName}`);
    } catch (error) {
      console.log("Error creating stream user ", error);
    }

    return res.status(201).json({
      success: true,
      message: "You're all set! Your account is ready",
      user,
      token,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Error occured while creating an user",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // console.log(email, password);

    const missingFields = [!email && "email", !password && "password"].filter(
      Boolean,
    );
    if (!email || !password) {
      return res.status(404).json({
        success: false,
        message: "All fields are required",
        missingFields,
      });
    }

    // finding the user
    const user = await userModel.findOne({ email: email });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User could not found",
      });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(404).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // create the token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET_KEY, {
      expiresIn: "1d",
    });

    // store the token in the cookie
    res.cookie("token", token, {
      maxAge: 1000 * 60 * 60 * 24,
      httpOnly: true,
      secure: false,
    });

    return res.status(200).json({
      success: true,
      message: "Success! You have logged in",
      token,
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Could not logged in",
    });
  }
};

export const logout = async (req, res) => {
  try {
    res.cookie("token", "", { maxAge: 0 });
    return res.status(200).json({
      success: true,
      message: "Successfully logged out",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Could not logged in",
    });
  }
};

export const getUser = async (req, res) => {
  try {
    const userId = req.id;

    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Could not find the user",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const onboard = async (req, res) => {
  try {
    const { name, bio, learningLanguage, nativeLanguage, location } = req.body;
    // console.log(fullName, bio, learningLanguage, nativeLanguage, location);

    const missingFields = [
      !name && "name",
      !bio && "bio",
      !learningLanguage && "learningLanguage",
      !nativeLanguage && "nativeLanguage",
      !location && "location",
    ].filter(Boolean);

    if (!name || !bio || !learningLanguage || !nativeLanguage || !location) {
      return res.status(404).json({
        success: false,
        message: "All fields are required",
        missingFields,
      });
    }

    const userId = req.id;
    const user = await userModel.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const userData = {
      fullName: name,
      bio,
      learningLanguage,
      nativeLanguage,
      location,
      isOnboarded: true,
    };

    // userId tak update kora hobe ki diye, seta holo userData
    const updatedUser = await userModel
      .findByIdAndUpdate(userId, userData, {
        new: true,
      })
      .select("-password");

    try {
      // update the user in STREAM
      await upsertUsers({
        id: updatedUser._id.toString(),
        name: updatedUser.fullName,
        image: updatedUser.profilePic || "",
      });
      console.log(
        `Successfully updated in the STREAM for ${updatedUser.fullName}`,
      );
    } catch (error) {
      console.log("Error in updating the user in STREAM ", error);
    }

    return res.status(200).json({
      success: true,
      message: "Successfully Onboarded",
      updatedUser,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
