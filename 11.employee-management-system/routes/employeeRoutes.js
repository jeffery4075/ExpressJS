import express from "express";

import {
    addEmployee,
    getAllEmployees,
    getSingleEmployee,
    updateEmployee,
    deleteEmployee
} from "../controllers/employeeController.js";

import authenticateToken from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", authenticateToken, adminOnly,upload.single("profileImage"), addEmployee);

router.get("/",authenticateToken,getAllEmployees);

router.get("/:employeeId",authenticateToken,getSingleEmployee);

router.put("/:employeeId", authenticateToken, adminOnly,updateEmployee);

router.delete("/:employeeId", authenticateToken, adminOnly,deleteEmployee);

export default router;