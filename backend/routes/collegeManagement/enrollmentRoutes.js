import { Router } from "express";
import {
  getAllEnrollments,
  getEnrollmentById,
  createEnrollment,
  updateEnrollment,
  deleteEnrollment,
  updateFeePayment,
  getEnrollmentsByDepartment,
  getFeeStatistics
} from "../../controllers/collegeManagement/EnrollmentController.js";

const router = Router();

// Get all enrollments
router.get("/", getAllEnrollments);

// Get enrollment by ID
router.get("/:id", getEnrollmentById);

// Get enrollments by department
router.get("/department/:departmentId", getEnrollmentsByDepartment);

// Get fee statistics
router.get("/stats/fees", getFeeStatistics);

// Create new enrollment
router.post("/", createEnrollment);

// Update enrollment
router.put("/:id", updateEnrollment);

// Update fee payment
router.put("/:id/fee-payment", updateFeePayment);

// Delete enrollment
router.delete("/:id", deleteEnrollment);

export default router;