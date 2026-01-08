import mongoose from "mongoose";

const hostelVisitorSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  name: { type: String, required: true },
  relation: { type: String },
  visitDate: { type: Date, default: Date.now },
  inTime: { type: String, required: true },
  outTime: { type: String }
});

export default mongoose.model("HostelVisitor", hostelVisitorSchema);