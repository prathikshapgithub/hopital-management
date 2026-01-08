import { Router } from "express";
import { detectConflicts } from "../../controllers/collegeManagement/TimetableConflictController.js";

const router = Router();

router.get("/", detectConflicts);

export default router;