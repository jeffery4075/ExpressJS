import express from "express";

import {
    addEmployee,
    getAllEmployees,
    getSingleEmployee,
    updateEmployee,
    deleteEmployee
} from "../controllers/employeeController.js";

import authenticateToken from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/",authenticateToken,addEmployee);

router.get("/",authenticateToken,getAllEmployees);

router.get("/:employeeId",authenticateToken,getSingleEmployee);

router.put("/:employeeId", authenticateToken,updateEmployee);

router.delete("/:employeeId", authenticateToken,deleteEmployee);

export default router;