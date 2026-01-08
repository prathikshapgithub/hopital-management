import EmployeeAttendance from "../../models/hrms/EmployeeAttendance.js";

// Mark attendance
export async function markEmployeeAttendance(req, res) {
  try {
    const attendance = new EmployeeAttendance(req.body);
    await attendance.save();
    res.status(201).json(attendance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

// Get all attendance records
export async function getAllEmployeeAttendance(req, res) {
  try {
    const records = await EmployeeAttendance.find();
    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Delete an attendance record
export async function deleteEmployeeAttendance(req, res) {
  try {
    const { id } = req.params;
    await EmployeeAttendance.findByIdAndDelete(id);
    res.json({ message: "Attendance record deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}