import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  hostel: { type: mongoose.Schema.Types.ObjectId, ref: "Hostel", required: true },
  roomNumber: { type: String, required: true },
  type: { type: String, enum: ["single", "double", "triple"], default: "single" },
  capacity: { type: Number, required: true },
  occupants: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }]
});

export default mongoose.model("Room", roomSchema);