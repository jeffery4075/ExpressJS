import mongoose from "mongoose";
import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";


dotenv.config();

const app = express();
app.use(express.json());
const PORT = process.env.PORT;

app.use("/api/auth",authRoutes);


app.use("/api/student",studentRoutes)

mongoose.connect(process.env.MONGO_URL)
.then(() => {
    console.log("Database connected successfully");

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})
.catch((error) => {
    console.log("DB connection failed:", error.message);
});