import mongoose from "mongoose";

const contractSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  contractType: { type: String, required: true },
  startDate: { type: String, required: true },
  endDate: { type: String, required: true },
  documentUrl: { type: String, required: true }
});

export default mongoose.model("Contract", contractSchema);