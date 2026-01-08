import mongoose from "mongoose";

const employeeAttendanceSchema = new mongoose.Schema({
  employee: { type: String, required: true }, // Use ObjectId if you want to reference Employee
  date: { type: String, required: true },
  status: { type: String, enum: ["Present", "Absent"], required: true },
  method: { type: String, enum: ["Manual", "Biometric"], required: true }
});

export default mongoose.model("EmployeeAttendance", employeeAttendanceSchema);