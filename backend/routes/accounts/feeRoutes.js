import express from "express";
import {
  createFeeStructure,
  getAllFeeRecords,
  getFeeDetails,
  updateFeeStructure,
  deleteFee
} from "../../controllers/accounts/FeeController.js";

const router = express.Router();

// Route to create a new fee structure
router.post("/structures", createFeeStructure);

// Route to get all fee records
router.get("/", getAllFeeRecords);

// Route to get fee details for a specific student and/or academic year
router.get("/details", getFeeDetails);

// Route to update a fee structure (e.g., add late fees)
router.patch("/:feeId", updateFeeStructure);

// Route to delete a fee record
router.delete("/:id", deleteFee);

export default router;