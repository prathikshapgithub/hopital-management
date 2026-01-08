import { Router } from "express";
import {
  createScholarship,
  getAllScholarships,
  getScholarshipById,
  updateScholarship,
  deleteScholarship,
  applyForScholarship,
  reviewApplication,
  awardScholarship,
  updateRecipientStatus,
  getEligibleStudents,
  getScholarshipStats,
  getScholarshipsByDepartment,
  getStudentScholarships
} from "../../controllers/collegeManagement/ScholarshipController.js";

const router = Router();

// Basic CRUD operations
router.post("/", createScholarship);
router.get("/", getAllScholarships);
router.get("/stats", getScholarshipStats);
router.get("/:id", getScholarshipById);
router.put("/:id", updateScholarship);
router.delete("/:id", deleteScholarship);

// Application management
router.post("/:scholarshipId/apply", applyForScholarship);
router.put("/:scholarshipId/applications/:applicationId/review", reviewApplication);

// Recipient management
router.post("/:scholarshipId/award", awardScholarship);
router.put("/:scholarshipId/recipients/:recipientId/status", updateRecipientStatus);

// Queries and analytics
router.get("/:scholarshipId/eligible-students", getEligibleStudents);
router.get("/department/:departmentId", getScholarshipsByDepartment);
router.get("/student/:studentId", getStudentScholarships);

export default router;