import { Router } from "express";
import {
  getAllDepartments,
  getDepartmentById,
  createDepartment,
  updateDepartment,
  deleteDepartment,
  getDepartmentStats
} from "../../controllers/collegeManagement/DepartmentController.js";

const router = Router();

// Get all departments
router.get("/", getAllDepartments);

// Get department by ID
router.get("/:id", getDepartmentById);

// Get department statistics
router.get("/stats/overview", getDepartmentStats);

// Create new department
router.post("/", createDepartment);

// Update department
router.put("/:id", updateDepartment);

// Delete department
router.delete("/:id", deleteDepartment);

export default router;