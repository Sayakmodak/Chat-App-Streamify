import { userModel } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { upsertUsers } from "../lib/stream.js";
dotenv.config({});

export const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(500).json({
        success: false,
        message: "all feilds are required",
      });
    }
    // checking the password length
    if (password.length < 6) {
      return res.status(500).json({
        success: false,
        message: "Password must be more than 6 chracters",
      });
    }

    // email format checking
    let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regex.test(email)) {
      return res.status(500).json({
        message: "Invalid email address, check the email name",
      });
    }

    // if the user already exists
    const isUserExists = await userModel.findOne({ email: email });
    if (isUserExists) {
      return res.status(500).json({
        success: false,
        message: "User already exists, try different email",
      });
    }

    // hashing the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const randomNum = Math.floor(Math.random() * 100) + 1;
    const randomAvatarPic = `https://avatar.iran.liara.run/public/${randomNum}`;

    // create and store the user in the db
    const user = await userModel.create({
      fullName: fullName,
      email: email,
      password: hashedPassword,
      profilePic: randomAvatarPic,
    });

    try {
      // upsert the user in Stream
      await upsertUsers({
        id: user._id,
        name: user.fullName,
        image: user.profilePic || "",
      });
      console.log(`Stream user created for ${user.fullName}`);
    } catch (error) {
      console.log("Error creating stream user ", error);
    }

    return res.status(201).json({
      success: true,
      message: "User is registered successfully",
      user,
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
    if (!email || !password) {
      return res.status(404).json({
        success: false,
        message: "All fields are required",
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
    // console.log("token ", token);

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

export const onboard = async (req, res) => {
  try {
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
