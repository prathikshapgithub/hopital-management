import mongoose from "mongoose";

const budgetSchema = new mongoose.Schema({
  department: { type: String, required: true },
  amount: { type: Number, required: true }
});

export default mongoose.models.Budget || mongoose.model("Budget", budgetSchema);