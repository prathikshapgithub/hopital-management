import { Router } from "express";
import {
  markFacultyAttendance,
  markBulkFacultyAttendance,
  getAllFacultyAttendance,
  getFacultyAttendanceStats,
  getFacultyByDepartment,
  getFacultyAttendanceReport,
  updateFacultyAttendance,
  updateLeaveApproval,
  deleteFacultyAttendance,
  verifyFacultyAttendance,
  getFacultyAttendanceAnalytics
} from "../../controllers/collegeManagement/FacultyAttendanceController.js";

const router = Router();

// Individual attendance operations
router.post("/", markFacultyAttendance);
router.post("/bulk", markBulkFacultyAttendance);
router.get("/", getAllFacultyAttendance);
router.get("/stats", getFacultyAttendanceStats);
router.get("/analytics", getFacultyAttendanceAnalytics);
router.get("/department/:departmentId/faculty", getFacultyByDepartment);
router.get("/faculty/:facultyId/report", getFacultyAttendanceReport);
router.put("/:id", updateFacultyAttendance);
router.patch("/:id/leave-approval", updateLeaveApproval);
router.patch("/:id/verify", verifyFacultyAttendance);
router.delete("/:id", deleteFacultyAttendance);

export default router;