import genToken from "../config/token.js";
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import cookie from "cookie-parser";
import Otp from "../models/otp.model.js"; // Import OTP model
import sendEmail from "../utils/sendEmail.js"; // Import Email util
import otpGenerator from "otp-generator";

//Singup

// 1. New Function: Send OTP
export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    // Check if user already exists
    const checkUser = await User.findOne({ email });
    if (checkUser)
      return res.status(400).json({ message: "Email already registered" });

    // Generate 6 digit OTP
    const otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    await Otp.findOneAndUpdate(
      { email },
      { otp },
      { upsert: true, returnDocument: "after" }
    );
    // Send Email
    await sendEmail(email, otp);

    return res.status(200).json({ message: "OTP sent to your email" });
  } catch (error) {
    return res.status(500).json({ message: `OTP Error: ${error.message}` });
  }
};

// 2. Updated Signup: Now requires OTP
export const signUp = async (req, res) => {
  try {
    const { userName, email, password, otp } = req.body; // Added otp here

    // A. Verify OTP first
    const otpCheck = await Otp.findOne({ email, otp });
    if (!otpCheck) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    // B. Existing Checks
    const checkUserByUserName = await User.findOne({ userName });
    if (checkUserByUserName) {
      return res.status(400).json({ message: "userName already exist" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "password must be at least 6 characters" });
    }

    // C. Create User
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      userName,
      email,
      password: hashedPassword,
    });

    // D. Cleanup: Delete OTP after successful signup
    await Otp.deleteOne({ email });

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "Strict",
      secure: false,
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: `signup error ${error}` });
  }
};

//Login

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }

    //if user exist then match password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "incorrect password" });
    }

    const token = await genToken(user._id);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000, //it is 7day
      sameSite: "Strict",
      secure: false,
    });

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: `login error ${error}` });
  }
};

//Logout

export const logOut = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "logOut successfully" });
  } catch (error) {
    return res.status(500).json({ message: `logOut error ${error}` });
  }
};
