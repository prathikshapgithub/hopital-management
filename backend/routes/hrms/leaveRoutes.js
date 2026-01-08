import { Router } from "express";
import {
  applyLeave,
  getAllLeaves,
  approveLeave,
  rejectLeave,
  deleteLeave
} from "../../controllers/hrms/LeaveController.js";

const router = Router();

router.post("/", applyLeave);
router.get("/", getAllLeaves);
router.put("/:id/approve", approveLeave);
router.put("/:id/reject", rejectLeave);
router.delete("/:id", deleteLeave);

export default router;