import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT;

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("Database connected successfully")

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
})

import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.json());
const PORT = process.env.PORT;

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("Database connected successfully")

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
})

.catch((error) => {
    console.log("Database connection failed:", error.message);
});