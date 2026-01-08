import express, { json } from 'express';
import connectDB from './utils/db.js';
import cors from 'cors';

const app = express();
connectDB();
const PORT = 5173

app.use(json());
app.use(cors({}))

// Routes
import studentRoutes from './routes/studentRoutes.js';
import courseRoutes from './routes/courseRoutes.js';
import facultyRoutes from './routes/facultyRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import noticeRoutes from './routes/noticeRoutes.js';
import authRoutes from './routes/authRoutes.js';
import hostelRoutes from './routes/hostelManagement/hostelRoutes.js';
import roomRoutes from './routes/hostelManagement/roomRoutes.js';
import hostelLeaveRoutes from './routes/hostelManagement/leaveRoutes.js';
import visitorRoutes from './routes/hostelManagement/visitorRoutes.js';
import complaintRoutes from './routes/hostelManagement/complaintRoutes.js';
import hostelResidentRoutes from './routes/hostelManagement/hostelResidentRoutes.js';
import collegeDepartmentRoutes from './routes/collegeManagement/departmentRoutes.js';
import collegeFacultyRoutes from './routes/collegeManagement/facultyRoutes.js';
import enrollmentRoutes from './routes/collegeManagement/enrollmentRoutes.js';
import examRoutes from './routes/collegeManagement/examRoutes.js';
import resultRoutes from './routes/collegeManagement/resultRoutes.js';
import scholarshipRoutes from "./routes/collegeManagement/scholarshipRoutes.js";
import lectureScheduleRoutes from "./routes/collegeManagement/lectureScheduleRoutes.js";
import roomAllocationRoutes from "./routes/collegeManagement/roomAllocationRoutes.js";
import facultySubjectMappingRoutes from "./routes/collegeManagement/facultySubjectMappingRoutes.js";
import timetableConflictRoutes from "./routes/collegeManagement/timetableConflictRoutes.js";
import studentAttendanceRoutes from "./routes/collegeManagement/studentAttendanceRoutes.js";
import facultyAttendanceRoutes from "./routes/collegeManagement/facultyAttendanceRoutes.js";
import attendanceReportRoutes from "./routes/collegeManagement/attendanceReportRoutes.js";
import libraryBookRoutes from "./routes/collegeManagement/libraryBookRoutes.js";
import libraryIssueRoutes from "./routes/collegeManagement/libraryIssueRoutes.js";
import libraryFineRoutes from "./routes/collegeManagement/libraryFineRoutes.js";
import libraryReservationRoutes from "./routes/collegeManagement/libraryReservationRoutes.js";
import employeeRoutes from "./routes/hrms/employeeRoutes.js";
import employeeAttendanceRoutes from "./routes/hrms/employeeAttendanceRoutes.js";
import hrmsLeaveRoutes from "./routes/hrms/leaveRoutes.js";
import payrollRoutes from "./routes/hrms/payrollRoutes.js";
import hrmsDepartmentRoutes from "./routes/hrms/departmentRoutes.js";
import roleRoutes from "./routes/hrms/roleRoutes.js";
import roleMappingRoutes from "./routes/hrms/roleMappingRoutes.js";
import contractRoutes from "./routes/hrms/contractRoutes.js";
import path from "path";
import feeRoutes from "./routes/accounts/feeRoutes.js";
import salaryRoutes from "./routes/accounts/salaryRoutes.js";
import budgetRoutes from "./routes/accounts/budgetRoutes.js";
import vendorRoutes from "./routes/accounts/vendorRoutes.js";
import ledgerRoutes from "./routes/accounts/ledgerRoutes.js";
import supportTicketRoutes from "./routes/supportTicketRoutes.js";
import projectRoutes from "./routes/projectManagement/projectRoutes.js";


// Mounting routes
app.use('/api/students', studentRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notice', noticeRoutes);
app.use('/api/login', authRoutes);
app.use('/api/hostels', hostelRoutes);
app.use('/api/rooms', roomRoutes);
app.use('/api/hostel-leaves', hostelLeaveRoutes);
app.use('/api/hostel-visitors', visitorRoutes);
app.use('/api/hostel-complaints', complaintRoutes);
app.use('/api/hostel-residents', hostelResidentRoutes);
app.use('/api/departments', collegeDepartmentRoutes);
app.use('/api/college-faculty', collegeFacultyRoutes);
app.use('/api/enrollments', enrollmentRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/results', resultRoutes);
app.use("/api/scholarships", scholarshipRoutes);
app.use("/api/lecture-schedules", lectureScheduleRoutes);
app.use("/api/room-allocations", roomAllocationRoutes);
app.use("/api/faculty-subject-mappings", facultySubjectMappingRoutes);
app.use("/api/timetable-conflicts", timetableConflictRoutes);
app.use("/api/student-attendance", studentAttendanceRoutes);
app.use("/api/faculty-attendance", facultyAttendanceRoutes);
app.use("/api/attendance-reports", attendanceReportRoutes);
app.use("/api/library-books", libraryBookRoutes);
app.use("/api/library-issues", libraryIssueRoutes);
app.use("/api/library-fines", libraryFineRoutes);
app.use("/api/library-reservations", libraryReservationRoutes);
app.use("/api/hrms/employees", employeeRoutes);
app.use("/api/hrms/attendance", employeeAttendanceRoutes);
app.use("/api/hrms/leaves", hrmsLeaveRoutes);
app.use("/api/hrms/payrolls", payrollRoutes);
app.use("/api/hrms/departments", hrmsDepartmentRoutes);
app.use("/api/hrms/roles", roleRoutes);
app.use("/api/hrms/role-mapping", roleMappingRoutes);
app.use("/api/hrms/contracts", contractRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "public", "uploads")));
app.use("/api/accounts/fees", feeRoutes);
app.use("/api/accounts/salaries", salaryRoutes);
app.use("/api/accounts/budgets", budgetRoutes);
app.use("/api/accounts/vendors", vendorRoutes);
app.use("/api/accounts/ledgers", ledgerRoutes);
app.use("/api/support-tickets", supportTicketRoutes);
app.use("/api/projects", projectRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something went wrong!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})