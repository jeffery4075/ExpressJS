import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from './User.js';

const router = express.Router();

// Register

router.post('/register', async(req,res) => {
    try {

        // Extract user details
        const{name,email,password } = req.body;

        // Validate incoming data
        if (!name || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        // Check whether the user already exists
        const existingUser = await User.findOne({email});

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        // Hash the password
        // bcrypt.hash(password, saltRounds)
        const hashedPassword = await bcrypt.hash(password,10);

        // Create a new user document
        const user = new User({
            name,
            email,
            password:hashedPassword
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




export default router;