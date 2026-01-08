import { Router } from "express";
import {
  applyLeave,
  getAllLeaves,
  updateLeaveStatus
} from "../../controllers/hostelMangement/LeaveController.js";

const router = Router();

router.post("/", applyLeave); // Student applies for leave
router.get("/", getAllLeaves); // Warden views all leaves
router.put("/:id", updateLeaveStatus); // Warden updates leave status

export default router;