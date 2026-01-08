import { Router } from "express";
import {
  addVendorPayment,
  getAllVendorPayments,
  deleteVendorPayment
} from "../../controllers/accounts/VendorPaymentController.js";

const router = Router();

router.post("/", addVendorPayment);
router.get("/", getAllVendorPayments);
router.delete("/:id", deleteVendorPayment);

export default router;