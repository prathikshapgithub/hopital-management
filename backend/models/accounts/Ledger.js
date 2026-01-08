import mongoose from "mongoose";

const ledgerSchema = new mongoose.Schema({
  entryType: { type: String, enum: ["Credit", "Debit"], required: true },
  description: { type: String, required: true },
  amount: { type: Number, required: true },
  date: { type: String, required: true }
});

export default mongoose.models.Ledger || mongoose.model("Ledger", ledgerSchema);