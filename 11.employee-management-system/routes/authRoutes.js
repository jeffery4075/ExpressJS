import {
    userRegister,
    userLogin,
    getProfile
} from "../controllers/authController.js";
import authenticateToken from "../middleware/authMiddleware.js";
import express from "express";

const router = express.Router();


router.post("/register", userRegister);

router.post("/login", userLogin);

router.get("/profile", authenticateToken, getProfile);

export default router;
