import { Router } from "express";
import {
  generatePayroll,
  getAllPayrolls,
  deletePayroll
} from "../../controllers/hrms/PayrollController.js";

const router = Router();

router.post("/", generatePayroll);
router.get("/", getAllPayrolls);
router.delete("/:id", deletePayroll);

export default router;