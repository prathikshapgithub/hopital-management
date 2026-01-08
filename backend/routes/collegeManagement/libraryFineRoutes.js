import { Router } from "express";
import {
  addFine,
  getAllFines,
  deleteFine,
  updateFinePayment,
  waiveFine
} from "../../controllers/collegeManagement/LibraryFineController.js";

const router = Router();

router.post("/", addFine);
router.get("/", getAllFines);
router.delete("/:id", deleteFine);
router.patch("/:id/payment", updateFinePayment);
router.patch("/:id/waive", waiveFine);

export default router;