//basic structure
//header.payload.signature

import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import userRoutes from './userRoutes.js'

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Authentication routes
app.use('/api/auth', userRoutes);

mongoose.connect(process.env.MONGO_URL)
.then(() =>{
    console.log("Database connected successfully");
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.log("Database connection failed:", error.message);
});
