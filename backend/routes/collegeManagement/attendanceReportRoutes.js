import { Router } from "express";
import { getAttendanceReport } from "../../controllers/collegeManagement/AttendanceReportController.js";

const router = Router();

router.get("/", getAttendanceReport);

export default router;