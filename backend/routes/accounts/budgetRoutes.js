import { Router } from "express";
import {
  addBudget,
  getAllBudgets,
  deleteBudget
} from "../../controllers/accounts/BudgetController.js";

const router = Router();

router.post("/", addBudget);
router.get("/", getAllBudgets);
router.delete("/:id", deleteBudget);

export default router;