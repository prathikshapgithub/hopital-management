import mongoose from "mongoose";

const leaveSchema = new mongoose.Schema({
  employee: { type: String, required: true }, // Use ObjectId if you want to reference Employee
  fromDate: { type: String, required: true },
  toDate: { type: String, required: true },
  reason: { type: String, required: true },
  status: { type: String, enum: ["Pending", "Approved", "Rejected"], default: "Pending" }
});

export default mongoose.model("Leave", leaveSchema);