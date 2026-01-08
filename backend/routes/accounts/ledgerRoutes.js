import { Router } from "express";
import {
  addLedger,
  getAllLedgers,
  deleteLedger
} from "../../controllers/accounts/LedgerController.js";

const router = Router();

router.post("/", addLedger);
router.get("/", getAllLedgers);
router.delete("/:id", deleteLedger);

export default router;