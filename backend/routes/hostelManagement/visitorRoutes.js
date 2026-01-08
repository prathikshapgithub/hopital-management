import { Router } from "express";
import {
  logVisitor,
  getVisitorsByStudent,
  updateOutTime
} from "../../controllers/hostelMangement/VisitorController.js";

const router = Router();

router.post("/", logVisitor);
router.get("/:studentId", getVisitorsByStudent);
router.put("/:id/out", updateOutTime);

export default router;