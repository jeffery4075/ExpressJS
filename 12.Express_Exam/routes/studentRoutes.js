import express from "express";

import {
    addStudent,
    getAllStudents,
    getSingleStudent,
    updateStudent,
    deleteStudent,
    filterStudent

} from "../controllers/studentController.js";

import authenticateToken from "../middleware/authMiddleware.js";
import adminOnly from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/filter", authenticateToken, filterStudent);

router.post("/", authenticateToken, adminOnly, addStudent);

router.get("/:studentId", authenticateToken, getSingleStudent);

router.get("/", authenticateToken, getAllStudents);



router.put("/:studentId", authenticateToken, adminOnly, updateStudent);

router.delete("/:studentId", authenticateToken, adminOnly, deleteStudent);

export default router;