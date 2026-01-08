import mongoose from "mongoose";

const payrollSchema = new mongoose.Schema({
  employee: { type: String, required: true }, // Use ObjectId if you want to reference Employee
  month: { type: String, required: true },
  year: { type: String, required: true },
  basic: { type: Number, required: true },
  allowances: { type: Number, required: true },
  deductions: { type: Number, required: true },
  netPay: { type: Number, required: true }
});

export default mongoose.model("Payroll", payrollSchema);