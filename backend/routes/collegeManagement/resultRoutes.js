import { Router } from "express";
import {
  getAllResults,
  getResultById,
  addResult,
  addBulkResults,
  updateResult,
  deleteResult,
  getResultsByStudent,
  getResultsByExam,
  getResultStats,
  publishResults
} from "../../controllers/collegeManagement/ResultController.js";

const router = Router();

// Get all results with filtering and pagination
router.get("/", getAllResults);

// Get result statistics (must come before /:id route)
router.get("/stats", getResultStats);

// Get results by student (must come before /:id route)
router.get("/student/:studentId", getResultsByStudent);

// Get results by exam (must come before /:id route)
router.get("/exam/:examId", getResultsByExam);

// Add single result
router.post("/", addResult);

// Add bulk results
router.post("/bulk", addBulkResults);

// Get result by ID (must come after specific routes)
router.get("/:id", getResultById);

// Update result
router.put("/:id", updateResult);

// Delete result
router.delete("/:id", deleteResult);

// Publish results for an exam
router.patch("/publish/:examId", publishResults);

export default router;