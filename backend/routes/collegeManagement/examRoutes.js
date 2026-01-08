import { Router } from "express";
import {
  getAllExams,
  getExamById,
  createExam,
  updateExam,
  deleteExam,
  getExamsByDepartment,
  getUpcomingExams,
  getExamStats,
  updateExamStatus
} from "../../controllers/collegeManagement/ExamController.js";

const router = Router();

// Get all exams
router.get("/", getAllExams);

// Get exam by ID
router.get("/:id", getExamById);

// Get upcoming exams
router.get("/upcoming/list", getUpcomingExams);

// Get exam statistics
router.get("/stats/overview", getExamStats);

// Get exams by department
router.get("/department/:departmentId", getExamsByDepartment);

// Create new exam
router.post("/", createExam);

// Update exam
router.put("/:id", updateExam);

// Update exam status
router.patch("/:id/status", updateExamStatus);

// Delete exam
router.delete("/:id", deleteExam);

export default router;