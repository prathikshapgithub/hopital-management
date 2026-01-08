import { Router } from "express";
import {
  getAllFaculty,
  getFacultyById,
  createFaculty,
  updateFaculty,
  deleteFaculty,
  getFacultyByDepartment
} from "../../controllers/collegeManagement/FacultyController.js";

const router = Router();

// Get all faculty
router.get("/", getAllFaculty);

// Get faculty by ID
router.get("/:id", getFacultyById);

// Get faculty by department
router.get("/department/:departmentId", getFacultyByDepartment);

// Create new faculty
router.post("/", createFaculty);

// Update faculty
router.put("/:id", updateFaculty);

// Delete faculty
router.delete("/:id", deleteFaculty);

export default router; 