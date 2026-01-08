import { Router } from "express";
import {
  markEmployeeAttendance,
  getAllEmployeeAttendance,
  deleteEmployeeAttendance
} from "../../controllers/hrms/EmployeeAttendanceController.js";

const router = Router();

router.post("/", markEmployeeAttendance);
router.get("/", getAllEmployeeAttendance);
router.delete("/:id", deleteEmployeeAttendance);

export default router;