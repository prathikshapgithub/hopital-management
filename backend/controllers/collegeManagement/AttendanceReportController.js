import StudentAttendance from "../../models/collegeManagement/StudentAttendance.js";
import FacultyAttendance from "../../models/collegeManagement/FacultyAttendance.js";

export async function getAttendanceReport(req, res) {
  try {
    const { type, date, subject, className } = req.query;
    let records = [];

    if (type === "faculty") {
      const query = {};
      if (date) query.date = date;
      if (className) query.className = className;
      records = await FacultyAttendance.find(query);
    } else {
      // Default to student
      const query = {};
      if (date) query.date = date;
      if (subject) query.subject = subject;
      if (className) query.className = className;
      records = await StudentAttendance.find(query);
    }

    res.json(records);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}