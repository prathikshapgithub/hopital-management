import mongoose from "mongoose";

const salarySchema = new mongoose.Schema({
  employee: { type: String, required: true },
  amount: { type: Number, required: true },
  month: { type: String, required: true },
  year: { type: String, required: true },
  date: { type: String, required: true }
});

export default mongoose.models.Salary || mongoose.model("Salary", salarySchema);