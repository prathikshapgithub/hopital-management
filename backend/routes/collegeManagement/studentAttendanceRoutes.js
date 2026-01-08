import { Router } from "express";
import {
  markStudentAttendance,
  markBulkStudentAttendance,
  getAllStudentAttendance,
  getAttendanceStats,
  getStudentsByClass,
  getStudentAttendanceReport,
  updateStudentAttendance,
  deleteStudentAttendance,
  verifyAttendance,
  getAttendanceAnalytics
} from "../../controllers/collegeManagement/StudentAttendanceController.js";

const router = Router();

// Individual attendance operations
router.post("/", markStudentAttendance);
router.post("/bulk", markBulkStudentAttendance);
router.get("/", getAllStudentAttendance);
router.get("/stats", getAttendanceStats);
router.get("/analytics", getAttendanceAnalytics);
router.get("/students-by-class", getStudentsByClass);
router.get("/student/:studentId/report", getStudentAttendanceReport);
router.put("/:id", updateStudentAttendance);
router.patch("/:id/verify", verifyAttendance);
router.delete("/:id", deleteStudentAttendance);

export default router;