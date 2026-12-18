import User from "../model/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

//User Registration

export const userRegister = async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;

        if (!name || !email || !password || !phone) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const exsistingUser = await User.findOne({ email });
        if (exsistingUser) {
            return res.status(409).json({
                message: "User already exist"
            });
        }

        const hasedPassword = await bcrypt.hash(password, 10);
        const user = new User({
            name,
            email,
            password: hasedPassword,
            phone
        })
        await user.save();

        res.status(201).json({
            message: "User registered successfully"
        })

    } catch (error) {
        return res.status(500).json({
            message: "Registration failed"
        });
    }
}

//Now Login User
export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1hr" }
        );

        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (error) {
        return res.status(500).json({
            message: "Login failed"
        });
    }
}

//Now User Profile

export const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password")

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        return res.status(200).json({
            message: "User profile retrieved succesfully",
            UserDetails:user
        });
    } catch (error) {
        return res.status(500).json({
            message: "Failed to retreive user profile"
        });
    }
};











