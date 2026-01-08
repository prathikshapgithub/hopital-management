import { Router } from "express";
import {
  createComplaint,
  getAllComplaints,
  updateComplaintStatus
} from "../../controllers/hostelMangement/ComplaintController.js";

const router = Router();

router.post("/", createComplaint);
router.get("/", getAllComplaints);
router.put("/:id", updateComplaintStatus);

export default router;