import Fee from "../../models/accounts/Fee.js";
import Student from "../../models/Student.js";
import { v4 as uuidv4 } from 'uuid';

// Create a new fee structure for a department for an academic year
export async function createFeeStructure(req, res) {
  try {
    const { department, academicYear, feeStructure, scholarship, installments } = req.body;

    if (!department) {
      return res.status(400).json({ message: "Department is required." });
    }

    // Validate installments
    if (!Array.isArray(installments) || installments.length === 0) {
      return res.status(400).json({ message: "At least one installment is required." });
    }
    for (const [i, inst] of installments.entries()) {
      if (
        inst.percentage === undefined ||
        inst.penalty === undefined ||
        inst.penaltyDays === undefined ||
        typeof inst.percentage !== 'number' ||
        typeof inst.penalty !== 'number' ||
        typeof inst.penaltyDays !== 'number'
      ) {
        return res.status(400).json({ message: `Installment #${i + 1} is missing required fields (percentage, penalty, penaltyDays) or has invalid types.` });
      }
    }

    const existingFee = await Fee.findOne({ department, academicYear });
    if (existingFee) {
      return res.status(400).json({ message: `Fee structure for ${academicYear} already exists for this department.` });
    }

    const fee = new Fee({
      department,
      academicYear,
      feeStructure,
      scholarship,
      installments
    });
    
    await fee.save();
    res.status(201).json({ message: "Fee structure created successfully", fee });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all fee records
export async function getAllFeeRecords(req, res) {
  try {
    const fees = await Fee.find()
      .populate("department", "name code");
    res.json(fees);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get fee details for a specific student
export async function getFeeDetails(req, res) {
    try {
      const { studentId, academicYear } = req.query;
      const query = {};
      if (studentId) query.student = studentId;
      if (academicYear) query.academicYear = academicYear;

      const feeDetails = await Fee.find(query).populate("department", "name code");
      if (!feeDetails || feeDetails.length === 0) {
        return res.status(404).json({ message: "No fee records found for the criteria" });
      }
      res.json(feeDetails);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
}


// Update fee structure (e.g., add late fees, adjust scholarship)
export async function updateFeeStructure(req, res) {
    try {
        const { feeId } = req.params;
        const updates = req.body; // e.g., { lateFee: 100 } or { scholarship: { name: 'Merit', amount: 5000 } }

        const fee = await Fee.findByIdAndUpdate(feeId, updates, { new: true });
        if (!fee) {
            return res.status(404).json({ message: "Fee structure not found" });
        }
        await fee.save(); // To trigger pre-save middleware
        res.json({ message: "Fee structure updated successfully", fee });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}


// Delete a fee record
export async function deleteFee(req, res) {
  try {
    const { id } = req.params;
    await Fee.findByIdAndDelete(id);
    res.json({ message: "Fee record deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}