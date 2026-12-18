import express from "express";
import {
    userRegister,
    userLogin,
    getProfile
} from "../controllers/authController.js";
import authenticateToken from "../middleware/authMiddleware.js";



const router = express.Router();

router.post("/register", userRegister);

router.post("/login", userLogin);

router.get("/profile", authenticateToken, getProfile);

export default router;
