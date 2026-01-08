import { Router } from "express";
import {
  addSalary,
  getAllSalaries,
  deleteSalary
} from "../../controllers/accounts/SalaryController.js";

const router = Router();

router.post("/", addSalary);
router.get("/", getAllSalaries);
router.delete("/:id", deleteSalary);

export default router;