import mongoose from "mongoose";

const hostelComplaintSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student", required: true },
  hostel: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
  type: { type: String, required: true }, // e.g., "maintenance", "cleanliness"
  description: { type: String, required: true },
  status: { type: String, enum: ["pending", "in progress", "resolved"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
  resolvedAt: { type: Date }
});

export default mongoose.model("HostelComplaint", hostelComplaintSchema);