import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from './User.js';
import dotenv from 'dotenv';

dotenv.config();
const router = express.Router();

// Register

router.post('/register', async (req, res) => {
    try {

        // Extract user details
        const { name, email, password } = req.body;

        // Validate incoming data
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check whether the user already exists
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        // Hash the password
        // bcrypt.hash(password, saltRounds)
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create a new user document
        const user = new User({
            name,
            email,
            password: hashedPassword
        });

        // Save the user in MongoDB
        await user.save();

        // Send success response
        res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed"
        });
    }
});

//Login
// Login

router.post('/login',async (req,res) => {
    try {
        const {email,password} = req.body;

        if (!email || !password){
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findOne({email});

        if(!user){
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(password,user.password);

        if(!isMatch){
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRE }
        );

        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch(error){
        res.status(500).json({
            message: "Login failed"
        });
    }
});




export default router;