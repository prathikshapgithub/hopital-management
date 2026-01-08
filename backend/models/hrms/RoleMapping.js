import mongoose from "mongoose";

const roleMappingSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
  role: { type: mongoose.Schema.Types.ObjectId, ref: "Role", required: true }
});

export default mongoose.model("RoleMapping", roleMappingSchema);